import type {
  ApiContext,
  ApiResult,
  OrderListQuery,
  UpdateOrderInput,
} from "../contracts/api-types.js";
import {
  getOrderRoute,
  listOrdersRoute,
  updateOrderRoute,
  fulfillOrderRoute,
  refundOrderRoute,
  exportOrdersRoute,
} from "./order-routes.js";
import {
  addNoteRoute,
  getCustomerRoute,
  listCustomersRoute,
  listNotesRoute,
} from "./customer-routes.js";
import { healthRoute } from "./health-route.js";

export type ApiRequest = {
  method: string;
  path: string;
  query?: Record<string, string | undefined>;
  body?: Record<string, unknown>;
};

export async function route(
  context: ApiContext,
  request: ApiRequest,
): Promise<ApiResult<unknown>> {
  const pieces = request.path.split("/").filter(Boolean);
  const resource = pieces[0];
  const id = pieces[1];

  try {
    if (resource === "health" && request.method === "GET")
      return healthRoute(context);
    if (resource === "orders" && pieces[2] === "fulfill" && id)
      return fulfillOrderRoute(context, id, request.query?.split === "true");
    if (resource === "orders" && pieces[2] === "refund" && id)
      return refundOrderRoute(
        context,
        id,
        String(request.body?.reason ?? "No reason"),
      );
    if (resource === "orders" && request.method === "GET" && !id) {
      return listOrdersRoute(context, request.query as OrderListQuery);
    }
    if (resource === "orders" && request.method === "GET" && id)
      return getOrderRoute(context, id);
    if (resource === "orders" && request.method === "PATCH" && id)
      return updateOrderRoute(context, id, request.body as UpdateOrderInput);
    if (resource === "exports" && request.method === "GET")
      return exportOrdersRoute(context, request.query?.dashboard === "true");
    if (resource === "customers" && request.method === "GET" && !id)
      return listCustomersRoute(context, request.query?.search);
    if (
      resource === "customers" &&
      request.method === "GET" &&
      id &&
      pieces[2] === "notes" &&
      pieces[3]
    )
      return listNotesRoute(context, id, pieces[3]);
    if (resource === "customers" && request.method === "GET" && id)
      return getCustomerRoute(context, id);
    if (
      resource === "customers" &&
      request.method === "POST" &&
      id &&
      pieces[2] === "notes"
    )
      return addNoteRoute(
        context,
        id,
        String(request.body?.orderId),
        String(request.body?.body),
      );
    return {
      ok: false,
      status: 404,
      error: {
        code: "ROUTE_NOT_FOUND",
        message: `${request.method} ${request.path} not found`,
        requestId: context.requestId,
      },
    };
  } catch (cause) {
    return {
      ok: false,
      status: 500,
      error: {
        code: "ROUTER_CRASH",
        message: cause instanceof Error ? cause.message : "Router failed",
        requestId: context.requestId,
      },
    };
  }
}
