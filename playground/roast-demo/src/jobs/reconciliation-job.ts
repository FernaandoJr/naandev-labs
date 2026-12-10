import { orders } from "../data.js";
import { listPayments } from "../integrations/payment-gateway.js";
import { getShipments } from "../integrations/shipping-gateway.js";
import { recordAudit } from "../services/audit-service.js";

export async function runReconciliationJob() {
  const payments = listPayments();
  const report = orders.map((order) => {
    const payment = payments.find((item) => item.orderId === order.id);
    const shipments = getShipments(order.id);
    const paymentMismatch = order.status !== "pending" && !payment;
    const shipmentMismatch =
      ["shipped", "delivered"].includes(order.status) && shipments.length === 0;
    if (paymentMismatch || shipmentMismatch)
      recordAudit("reconciliation-job", "mismatch", order.id, {
        paymentMismatch: String(paymentMismatch),
        shipmentMismatch: String(shipmentMismatch),
      });
    return {
      orderId: order.id,
      paymentMismatch,
      shipmentMismatch,
      ok: !paymentMismatch && !shipmentMismatch,
    };
  });
  return {
    checked: report.length,
    mismatches: report.filter((item) => !item.ok),
    report,
  };
}
