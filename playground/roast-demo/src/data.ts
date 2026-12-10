import type { Customer, InventoryItem, Order, SupportNote } from "./models.js";

export const customers: Customer[] = [
  {
    id: "cus-1",
    name: "Acme Foods",
    email: "ops@acme.test",
    tier: "enterprise",
  },
  {
    id: "cus-2",
    name: "Brisa Market",
    email: "hello@brisa.test",
    tier: "gold",
  },
  {
    id: "cus-3",
    name: "Casa Norte",
    email: "compras@casanorte.test",
    tier: "standard",
  },
];

export const orders: Order[] = [
  {
    id: "ord-1001",
    customerId: "cus-1",
    status: "paid",
    items: [
      { sku: "coffee-01", name: "House coffee", quantity: 20, unitPrice: 14.5 },
      { sku: "mug-02", name: "Ceramic mug", quantity: 6, unitPrice: 22 },
    ],
    total: 422,
    createdAt: "2025-05-12T08:00:00.000Z",
    priority: "rush",
  },
  {
    id: "ord-1002",
    customerId: "cus-2",
    status: "picking",
    items: [{ sku: "tea-03", name: "Green tea", quantity: 12, unitPrice: 11 }],
    total: 132,
    createdAt: "2025-05-13T13:30:00.000Z",
  },
  {
    id: "ord-1003",
    customerId: "cus-3",
    status: "pending",
    items: [
      { sku: "syrup-04", name: "Vanilla syrup", quantity: 8, unitPrice: 9.75 },
    ],
    total: 78,
    createdAt: "2025-05-14T16:10:00.000Z",
  },
];

export const inventory: InventoryItem[] = [
  { sku: "coffee-01", available: 24, reserved: 4 },
  { sku: "mug-02", available: 10, reserved: 2 },
  { sku: "tea-03", available: 14, reserved: 2 },
  { sku: "syrup-04", available: 8, reserved: 0 },
];

export const supportNotes: SupportNote[] = [
  {
    orderId: "ord-1001",
    body: "Customer requested morning delivery.",
    createdAt: "2025-05-13T08:00:00.000Z",
    internal: true,
  },
  {
    orderId: "ord-1002",
    body: "Asked whether split shipment is possible.",
    createdAt: "2025-05-14T09:15:00.000Z",
    internal: false,
  },
];
