import type { ApiContext, ApiResult } from "../contracts/api-types.js";
import { cacheSnapshot } from "../cache/order-cache.js";
import { metricsSnapshot } from "../observability/metrics.js";
import { getInventoryWarnings } from "../services/report-service.js";

export function healthRoute(context: ApiContext): ApiResult<unknown> {
  return {
    ok: true,
    status: 200,
    requestId: context.requestId,
    data: {
      status: getInventoryWarnings().length > 1 ? "degraded" : "ok",
      version: "0.0.0-local",
      dependencies: {
        database: "in-memory",
        payments: "reachable",
        shipping: "reachable",
      },
      cache: cacheSnapshot(),
      metrics: metricsSnapshot(),
    },
  };
}
