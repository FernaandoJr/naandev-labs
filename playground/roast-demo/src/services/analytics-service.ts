import { customers, orders, supportNotes } from "../data.js";
import type { Order } from "../models.js";

export type OperationsMetrics = {
  revenue: number;
  activeOrders: number;
  urgentOrders: number;
  customersAtRisk: string[];
  noteVolume: number;
};

function customerName(order: Order): string {
  return (
    customers.find((customer) => customer.id === order.customerId)?.name ??
    "Unknown customer"
  );
}

function isActive(order: Order): boolean {
  return order.status !== "delivered" && order.status !== "cancelled";
}

export function calculateOperationsMetrics(): OperationsMetrics {
  const revenue = orders
    .filter((order) => order.status !== "cancelled")
    .reduce((total, order) => total + order.total, 0);
  const activeOrders = orders.filter(isActive).length;
  const urgentOrders = orders.filter(
    (order) => order.priority === "rush" && isActive(order),
  ).length;
  const customersAtRisk = orders
    .filter((order) => order.status === "pending" || order.status === "picking")
    .filter(
      (order) =>
        order.priority === "rush" ||
        new Date(order.createdAt).getTime() < Date.now() - 86400000 * 2,
    )
    .map(customerName);
  const noteVolume = supportNotes.filter((note) => !note.internal).length;
  return { revenue, activeOrders, urgentOrders, customersAtRisk, noteVolume };
}

export function calculateCustomerLifetimeValue(customerId: string): number {
  return orders
    .filter(
      (order) =>
        order.customerId === customerId && order.status !== "cancelled",
    )
    .reduce((sum, order) => sum + order.total, 0);
}
