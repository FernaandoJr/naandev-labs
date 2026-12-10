import { customers, orders } from "../data.js";
import type { Customer, Order } from "../models.js";

const DEFAULT_SLA_HOURS = 48;
const GOLD_SLA_HOURS = 24;
const ENTERPRISE_SLA_HOURS = 12;

function hoursSince(date: string): number {
  return (Date.now() - new Date(date).getTime()) / 3600000;
}

function targetHours(customer: Customer | undefined): number {
  if (customer?.tier === "enterprise") return ENTERPRISE_SLA_HOURS;
  if (customer?.tier === "gold") return GOLD_SLA_HOURS;
  return DEFAULT_SLA_HOURS;
}

export function isOrderLate(order: Order): boolean {
  const customer = customers.find((item) => item.id === order.customerId);
  return (
    hoursSince(order.createdAt) > targetHours(customer) &&
    !["delivered", "cancelled"].includes(order.status)
  );
}

export function getSlaDeadline(order: Order): Date {
  const customer = customers.find((item) => item.id === order.customerId);
  const deadline = new Date(order.createdAt);
  deadline.setHours(deadline.getHours() + targetHours(customer));
  return deadline;
}

export function listLateOrders() {
  return orders.filter(isOrderLate);
}
