import type { Order, OrderItem, OrderStatus } from "../models.js";

export type UserRole = "viewer" | "operator" | "manager" | "admin";

export type ApiUser = {
  id: string;
  email: string;
  role: UserRole;
  customerId?: string;
};

export type ApiContext = {
  requestId: string;
  user: ApiUser;
  ip: string;
};

export type ApiError = {
  code: string;
  message: string;
  requestId: string;
  details?: Record<string, string>;
};

export type ApiResult<T> =
  | { ok: true; status: number; data: T; requestId: string }
  | { ok: false; status: number; error: ApiError };

export type OrderListQuery = {
  page?: number;
  pageSize?: number;
  status?: OrderStatus;
  customerId?: string;
  search?: string;
  includeCancelled?: boolean;
  sort?: "createdAt" | "total" | "priority";
  direction?: "asc" | "desc";
};

export type PagedOrders = {
  items: Order[];
  page: number;
  pageSize: number;
  total: number;
  hasNext: boolean;
};

export type CreateOrderInput = {
  customerId: string;
  items: OrderItem[];
  priority?: Order["priority"];
  source?: "dashboard" | "import" | "api";
};

export type UpdateOrderInput = {
  status?: OrderStatus;
  priority?: Order["priority"];
  metadata?: Record<string, string>;
};
