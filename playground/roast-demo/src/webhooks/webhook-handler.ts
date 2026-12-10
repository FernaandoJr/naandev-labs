import { orderRepository } from "../repositories/order-repository.js";
import { recordAudit } from "../services/audit-service.js";
import { invalidateOrderCache } from "../cache/order-cache.js";
import { increment } from "../observability/metrics.js";

export type WebhookEvent = {
  id: string;
  type:
    | "payment.captured"
    | "shipment.in_transit"
    | "shipment.delivered"
    | "customer.updated";
  receivedAt: string;
  payload: Record<string, unknown>;
};

const processedEvents = new Set<string>();

function stringValue(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function handleWebhook(event: WebhookEvent) {
  if (processedEvents.has(event.id))
    return { ignored: true, reason: "duplicate" };
  processedEvents.add(event.id);
  const orderId = stringValue(event.payload.orderId);
  const order = orderId ? orderRepository.findById(orderId) : undefined;

  if (event.type === "payment.captured" && order && order.status === "pending")
    order.status = "paid";
  if (event.type === "shipment.in_transit" && order) order.status = "shipped";
  if (event.type === "shipment.delivered" && order) order.status = "delivered";
  if (order) {
    invalidateOrderCache(order.id);
    recordAudit("webhook", event.type, order.id, { webhookId: event.id });
  }
  increment(`webhook.${event.type}`);
  return { ignored: false, orderId, status: order?.status ?? "unmatched" };
}

export function clearProcessedWebhooks() {
  processedEvents.clear();
}
