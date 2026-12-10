import { customers, inventory, orders, supportNotes } from "../data.js";
import type { Order, OrderStatus } from "../models.js";

export type DashboardRow = {
  orderId: string;
  customer: string;
  status: string;
  total: string;
  ageInDays: number;
  risk: "low" | "medium" | "high";
  notes: number;
};

function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function getAgeInDays(order: Order): number {
  const created = new Date(order.createdAt).getTime();
  return Math.floor((Date.now() - created) / 86400000);
}

function getRisk(order: Order, age: number): "low" | "medium" | "high" {
  if (order.status === "cancelled") return "low";
  if (order.priority === "rush" && age > 1) return "high";
  if (order.status === "pending" && age > 2) return "high";
  if (order.status === "picking" && age > 3) return "medium";
  return "low";
}

export function buildDashboardRows(status?: OrderStatus): DashboardRow[] {
  return orders
    .filter((order) => !status || order.status === status)
    .map((order) => {
      const customer = customers.find((item) => item.id === order.customerId);
      const age = getAgeInDays(order);
      return {
        orderId: order.id,
        customer: customer?.name ?? "Unknown customer",
        status: order.status.toUpperCase(),
        total: formatMoney(order.total),
        ageInDays: age,
        risk: getRisk(order, age),
        notes: supportNotes.filter((note) => note.orderId === order.id).length,
      };
    });
}

export function getInventoryWarnings(): string[] {
  return inventory
    .filter((item) => item.available - item.reserved <= 2)
    .map(
      (item) =>
        `${item.sku} has only ${item.available - item.reserved} available`,
    );
}

export function calculateSlaScore(order: Order): number {
  const age = getAgeInDays(order);
  const customer = customers.find((item) => item.id === order.customerId);
  let score = 100;
  if (order.status === "pending") score -= age * 10;
  if (order.status === "picking") score -= age * 6;
  if (order.priority === "rush") score -= age * 12;
  if (customer?.tier === "enterprise") score += 5;
  return Math.max(0, Math.min(100, score));
}
