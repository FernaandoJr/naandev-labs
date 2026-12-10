import {
  auditEventsForOrder,
  recordAudit,
} from "../services/fulfillment-audit.js";
import { getOrder } from "./order-service.js";
import { reserveForOrder } from "./inventory-service.js";
import {
  authorizePayment,
  capturePayment,
} from "../integrations/payment-gateway.js";
import { createShipment } from "../integrations/shipping-gateway.js";
import { notifySupport, sendCustomerEmail } from "./notification-service.js";
import { customerRepository } from "../repositories/customer-repository.js";

export type FulfillmentResult = {
  orderId: string;
  paymentId: string;
  shipmentIds: string[];
  inventoryOperations: number;
  notifications: number;
  auditEvents: number;
};

export async function fulfillOrder(
  orderId: string,
): Promise<FulfillmentResult> {
  const order = getOrder(orderId);
  const customer = customerRepository.findForOrder(order.customerId, order.id);
  const inventoryOperations = reserveForOrder(order.id);
  const payment = await authorizePayment(order.id, order.total);
  await capturePayment(payment.id);

  const shipment = await createShipment(
    order.id,
    order.items.map((item) => item.sku),
    order.priority,
  );
  await notifySupport(order.id, "Order entered fulfillment");
  const emailed = await sendCustomerEmail(
    customer.email,
    "Fulfillment started",
    order.id,
  );
  recordAudit(order.id, "fulfilled", { actor: "fulfillment-worker" });

  return {
    orderId: order.id,
    paymentId: payment.id,
    shipmentIds: [shipment.id],
    inventoryOperations: inventoryOperations.length,
    notifications: emailed ? 2 : 1,
    auditEvents: auditEventsForOrder(order.id).length,
  };
}

export async function fulfillByChunks(
  orderId: string,
  splitEvery = 2,
): Promise<FulfillmentResult> {
  const order = getOrder(orderId);
  const operations = reserveForOrder(order.id);
  const payment = await authorizePayment(order.id, order.total);
  await capturePayment(payment.id);
  const shipmentIds: string[] = [];

  for (let index = 0; index < order.items.length; index += splitEvery) {
    const chunk = order.items.slice(index, index + splitEvery);
    const shipment = await createShipment(
      order.id,
      chunk.map((item) => item.sku),
      order.priority,
    );
    shipmentIds.push(shipment.id);
  }

  await notifySupport(order.id, `Created ${shipmentIds.length} shipments`);
  recordAudit(order.id, "fulfilled-in-chunks", {
    actor: "fulfillment-worker",
    shipments: String(shipmentIds.length),
  });
  return {
    orderId,
    paymentId: payment.id,
    shipmentIds,
    inventoryOperations: operations.length,
    notifications: 1,
    auditEvents: auditEventsForOrder(order.id).length,
  };
}
