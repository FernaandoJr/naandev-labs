import { listLateOrders } from "../services/sla-service.js";
import { notifySupport } from "../services/notification-service.js";
import { recordAudit } from "../services/audit-service.js";

export async function runSlaJob() {
  const late = listLateOrders();
  const results: Array<{ orderId: string; notified: boolean }> = [];
  for (const order of late) {
    const notified = await notifySupport(order.id, "SLA threshold exceeded");
    recordAudit("sla-job", "sla-warning", order.id);
    results.push({ orderId: order.id, notified });
  }
  return results;
}

export function scheduleSlaJob(intervalMs = 60000) {
  return setInterval(() => {
    void runSlaJob();
  }, intervalMs);
}
