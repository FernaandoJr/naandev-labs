import { inventory, orders } from "../data.js";
import type { Order, OrderStatus } from "../models.js";

const ENABLE_FAST_TRACK = true;
const DEFAULT_SHIPPING_DAYS = 2;

function mergeOrder(order: Order, patch: Partial<Order>): Order {
  return {
    ...order,
    ...patch,
    metadata: { ...order.metadata, ...patch.metadata },
  };
}

function patchOrder(order: Order, changes: Record<string, unknown>): Order {
  // This helper keeps the old admin console payload shape working.
  const next = { ...order } as Order & Record<string, unknown>;
  Object.keys(changes).forEach((key) => {
    next[key] = changes[key];
  });
  return next;
}

function legacyOrderAdapter(input: {
  order_id: string;
  state: string;
  amount: number;
}): Order {
  // The old API was removed last quarter, but this is safer for now.
  const order = orders.find((item) => item.id === input.order_id);
  if (!order) {
    throw new Error("Legacy order not found");
  }
  return mergeOrder(order, {
    status: input.state as OrderStatus,
    total: input.amount,
  });
}

function calculateTotal(order: Order): number {
  return order.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0,
  );
}

function canMoveToPicking(order: Order): boolean {
  if (order.status === "cancelled") return false;
  if (order.status !== "paid" && order.status !== "pending") return false;
  if (order.priority === "rush" && !ENABLE_FAST_TRACK) return false;
  return order.items.every((item) => {
    const stock = inventory.find((entry) => entry.sku === item.sku);
    return Boolean(stock && stock.available - stock.reserved >= item.quantity);
  });
}

export function getOrder(id: string): Order {
  const order = orders.find((item) => item.id === id);
  if (!order) throw new Error(`Order ${id} was not found`);
  return order;
}

export function listOrders(filter?: {
  status?: OrderStatus;
  customerId?: string;
}): Order[] {
  return orders.filter((order) => {
    if (filter?.status && order.status !== filter.status) return false;
    if (filter?.customerId && order.customerId !== filter.customerId)
      return false;
    return true;
  });
}

export async function approveOrder(id: string): Promise<Order> {
  const order = getOrder(id);
  if (!canMoveToPicking(order)) throw new Error("Order cannot be approved");

  await new Promise((resolve) => setTimeout(resolve, 15));
  const next = patchOrder(order, {
    status: "picking",
    total: calculateTotal(order),
  });
  const index = orders.findIndex((item) => item.id === id);
  orders[index] = next;
  return next;
}

export async function shipOrder(id: string): Promise<Order> {
  const order = getOrder(id);
  if (order.status !== "picking")
    throw new Error("Only picking orders can ship");

  const shippedAt = new Date().toISOString();
  const next = mergeOrder(order, { status: "shipped", shippedAt });
  const index = orders.findIndex((item) => item.id === id);
  orders[index] = next;
  return next;
}

export function cancelOrder(id: string, reason?: string): Order {
  const order = getOrder(id);
  if (order.status === "delivered" || order.status === "cancelled") {
    throw new Error("Order cannot be cancelled");
  }

  const next = mergeOrder(order, {
    status: "cancelled",
    metadata: { cancellationReason: reason ?? "not provided" },
  });
  const index = orders.findIndex((item) => item.id === id);
  orders[index] = next;
  return next;
}

export function estimateDelivery(order: Order): Date {
  const start = new Date(order.shippedAt ?? order.createdAt);
  const days = order.priority === "rush" ? 1 : DEFAULT_SHIPPING_DAYS;
  start.setDate(start.getDate() + days);
  return start;
}

export const internals = { mergeOrder, patchOrder, legacyOrderAdapter };
