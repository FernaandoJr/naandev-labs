import { customers, orders } from "../data.js";
import { buildDashboardRows } from "./report-service.js";

function csv(value: unknown): string {
  return `"${String(value).replaceAll('"', '""')}"`;
}

export function exportOrdersCsv() {
  const headers = ["order_id", "customer", "status", "total", "created_at"];
  const lines = [headers.join(",")];
  for (const order of orders) {
    const customer = customers.find((item) => item.id === order.customerId);
    lines.push(
      [
        order.id,
        customer?.name ?? "",
        order.status,
        order.total,
        order.createdAt,
      ]
        .map(csv)
        .join(","),
    );
  }
  return lines.join("\n");
}

export function exportDashboardCsv() {
  const rows = buildDashboardRows();
  return [
    "order_id,customer,status,total,age,risk,notes",
    ...rows.map((row) =>
      [
        row.orderId,
        row.customer,
        row.status,
        row.total,
        row.ageInDays,
        row.risk,
        row.notes,
      ]
        .map(csv)
        .join(","),
    ),
  ].join("\n");
}
