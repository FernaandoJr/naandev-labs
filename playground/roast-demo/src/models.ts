export type OrderStatus =
  "pending" | "paid" | "picking" | "shipped" | "delivered" | "cancelled";

export type OrderItem = {
  sku: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

export type Order = {
  id: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  createdAt: string;
  shippedAt?: string;
  priority?: "normal" | "rush";
  metadata?: Record<string, string>;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  tier: "standard" | "gold" | "enterprise";
};

export type InventoryItem = {
  sku: string;
  available: number;
  reserved: number;
};

export type SupportNote = {
  orderId: string;
  body: string;
  createdAt: string;
  internal: boolean;
};
