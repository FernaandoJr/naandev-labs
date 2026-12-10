import type {
  ApiContext,
  ApiResult,
  OrderListQuery,
  PagedOrders,
  UpdateOrderInput,
} from "../contracts/api-types.js";
import {
  hasPermission,
  requirePermission,
} from "../auth/permission-service.js";
import { orderRepository } from "../repositories/order-repository.js";
import {
  approveOrder,
  cancelOrder,
  getOrder,
  shipOrder,
} from "../services/order-service.js";
import {
  fulfillByChunks,
  fulfillOrder,
} from "../services/fulfillment-service.js";
import { approveRefund, requestRefund } from "../services/refund-service.js";
import {
  exportDashboardCsv,
  exportOrdersCsv,
} from "../services/export-service.js";
import { recordAudit } from "../services/audit-service.js";

function ok<T>(context: ApiContext, data: T, status = 200): ApiResult<T> {
  return { ok: true, status, data, requestId: context.requestId };
}

function fail<T>(
  context: ApiContext,
  error: unknown,
  status = 400,
): ApiResult<T> {
  return {
    ok: false,
    status,
    error: {
      code:
        error instanceof Error && error.message.includes("not found")
          ? "NOT_FOUND"
          : "ORDER_REQUEST_FAILED",
      message: error instanceof Error ? error.message : "Order request failed",
      requestId: context.requestId,
    },
  };
}

export async function listOrdersRoute(
  context: ApiContext,
  query: OrderListQuery = {},
): Promise<ApiResult<PagedOrders>> {
  try {
    requirePermission(context, "orders:read");
    const page = query.page && query.page > 0 ? query.page : 1;
    const pageSize =
      query.pageSize && query.pageSize > 0 ? Math.min(query.pageSize, 100) : 25;
    const all = orderRepository.findAll(query);
    const items = all.slice((page - 1) * pageSize, page * pageSize);
    return ok(context, {
      items,
      page,
      pageSize,
      total: all.length,
      hasNext: page * pageSize < all.length,
    });
  } catch (error) {
    return fail(context, error, 403);
  }
}

export async function getOrderRoute(
  context: ApiContext,
  orderId: string,
): Promise<ApiResult<ReturnType<typeof getOrder>>> {
  try {
    requirePermission(context, "orders:read");
    return ok(context, getOrder(orderId));
  } catch (error) {
    return fail(context, error, 404);
  }
}

export async function updateOrderRoute(
  context: ApiContext,
  orderId: string,
  input: UpdateOrderInput,
): Promise<ApiResult<ReturnType<typeof getOrder>>> {
  try {
    if (input.status === "cancelled") {
      requirePermission(context, "orders:cancel");
      cancelOrder(orderId, input.metadata?.cancellationReason);
    } else if (input.status === "picking") {
      requirePermission(context, "orders:approve");
      await approveOrder(orderId);
    } else if (input.status === "shipped") {
      requirePermission(context, "orders:ship");
      await shipOrder(orderId);
    }

    const order = getOrder(orderId);
    if (input.priority) order.priority = input.priority;
    if (input.metadata)
      order.metadata = { ...order.metadata, ...input.metadata };
    orderRepository.save(order);
    recordAudit(context.user.id, "order-updated", orderId, { via: "api" });
    return ok(context, order);
  } catch (error) {
    return fail(context, error, 422);
  }
}

export async function fulfillOrderRoute(
  context: ApiContext,
  orderId: string,
  split = false,
): Promise<ApiResult<unknown>> {
  try {
    requirePermission(context, "orders:approve");
    const result = split
      ? await fulfillByChunks(orderId)
      : await fulfillOrder(orderId);
    return ok(context, result, 202);
  } catch (error) {
    return fail(context, error, 422);
  }
}

export async function refundOrderRoute(
  context: ApiContext,
  orderId: string,
  reason: string,
): Promise<ApiResult<unknown>> {
  try {
    requirePermission(context, "orders:refund");
    const result = await requestRefund({
      orderId,
      reason,
      requestedBy: context.user.email,
    });
    if (context.user.role === "admin") await approveRefund(orderId);
    return ok(context, result, 202);
  } catch (error) {
    return fail(context, error, 422);
  }
}

export function exportOrdersRoute(
  context: ApiContext,
  dashboard = false,
): ApiResult<string> {
  try {
    if (
      !hasPermission(context, "reports:read") &&
      context.user.role !== "admin"
    )
      throw new Error("Reports are restricted");
    return ok(
      context,
      dashboard ? exportDashboardCsv() : exportOrdersCsv(),
      200,
    );
  } catch (error) {
    return fail(context, error, 403);
  }
}
