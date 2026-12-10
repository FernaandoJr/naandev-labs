import { orders } from "../data.js";
import { customers } from "../data.js";
import { sendShipmentEmail } from "../services/notification-service.js";

const sentForOrder = new Set<string>();

export async function runShipmentNotificationJob() {
  const results: Array<{ orderId: string; sent: boolean }> = [];
  for (const order of orders) {
    if (order.status !== "shipped" || sentForOrder.has(order.id)) continue;
    const customer = customers.find((item) => item.id === order.customerId);
    if (!customer) continue;
    const sent = await sendShipmentEmail(customer.email, order.id);
    if (sent) sentForOrder.add(order.id);
    results.push({ orderId: order.id, sent });
  }
  return results;
}
