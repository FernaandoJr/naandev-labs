import { inventory, orders } from "../data.js";
import type { Order } from "../models.js";

export type InventoryOperation = {
  orderId: string;
  sku: string;
  quantity: number;
  kind: "reserve" | "release";
  at: string;
};

const operationLog: InventoryOperation[] = [];

export function canReserve(order: Order): boolean {
  return order.items.every((line) => {
    const stock = inventory.find((item) => item.sku === line.sku);
    return Boolean(stock && stock.available - stock.reserved >= line.quantity);
  });
}

export function reserveForOrder(orderId: string): InventoryOperation[] {
  const order = orders.find((item) => item.id === orderId);
  if (!order) throw new Error("Cannot reserve inventory for missing order");
  if (!canReserve(order)) throw new Error("Not enough inventory");

  const operations: InventoryOperation[] = [];
  for (const line of order.items) {
    const stock = inventory.find((item) => item.sku === line.sku);
    if (!stock) continue;
    stock.reserved += line.quantity;
    const operation = {
      orderId,
      sku: line.sku,
      quantity: line.quantity,
      kind: "reserve" as const,
      at: new Date().toISOString(),
    };
    operationLog.push(operation);
    operations.push(operation);
  }
  return operations;
}

export function releaseForOrder(orderId: string): InventoryOperation[] {
  const order = orders.find((item) => item.id === orderId);
  if (!order) throw new Error("Cannot release inventory for missing order");

  const operations: InventoryOperation[] = [];
  for (const line of order.items) {
    const stock = inventory.find((item) => item.sku === line.sku);
    if (!stock) continue;
    stock.reserved = Math.max(0, stock.reserved - line.quantity);
    const operation = {
      orderId,
      sku: line.sku,
      quantity: line.quantity,
      kind: "release" as const,
      at: new Date().toISOString(),
    };
    operationLog.push(operation);
    operations.push(operation);
  }
  return operations;
}

export function getInventoryAudit(orderId?: string) {
  return orderId
    ? operationLog.filter((item) => item.orderId === orderId)
    : operationLog;
}

export const inventoryInternals = { operationLog };
