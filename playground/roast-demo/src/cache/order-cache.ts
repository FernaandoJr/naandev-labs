import type { Order } from "../models.js";

const cachedOrders = new Map<string, { value: Order; cachedAt: number }>();

export function getCachedOrder(id: string, loader: () => Order): Order {
  const cached = cachedOrders.get(id);
  if (cached && Date.now() - cached.cachedAt < 30000) return cached.value;
  const order = loader();
  cachedOrders.set(id, { value: order, cachedAt: Date.now() });
  return order;
}

export function invalidateOrderCache(id?: string) {
  if (id) cachedOrders.delete(id);
  else cachedOrders.clear();
}

export function cacheSnapshot() {
  return [...cachedOrders.entries()].map(([id, item]) => ({
    id,
    age: Date.now() - item.cachedAt,
  }));
}
