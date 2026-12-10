import assert from "node:assert/strict";
import { fakeUser, createSession, getContext } from "../dist/src/auth/session-service.js";
import { route } from "../dist/src/api/router.js";
import { getCachedOrder, cacheSnapshot, invalidateOrderCache } from "../dist/src/cache/order-cache.js";
import { importOrdersCsv } from "../dist/src/services/bulk-import-service.js";
import { handleWebhook, clearProcessedWebhooks } from "../dist/src/webhooks/webhook-handler.js";

const context = getContext(createSession(fakeUser("admin-2", "admin")));
const health = await route(context, { method: "GET", path: "/health" });
assert.equal(health.ok, true);
assert.equal(health.data.status, "ok");

const imported = importOrdersCsv("id,customerId,items,priority,total,createdAt\nord-import-1,cus-1,sku:Demo:1:12.5,rush,12.5,2026-01-01T00:00:00.000Z");
assert.deepEqual(imported.created, ["ord-import-1"]);
assert.equal(imported.errors.length, 0);

const first = getCachedOrder("ord-import-1", () => ({ id: "ord-import-1", customerId: "cus-1", status: "pending", items: [], total: 12.5, createdAt: "2026-01-01" }));
assert.equal(cacheSnapshot().length, 1);
assert.equal(getCachedOrder("ord-import-1", () => { throw new Error("should use cache"); }), first);
invalidateOrderCache();

clearProcessedWebhooks();
const event = { id: "evt-1", type: "payment.captured", receivedAt: new Date().toISOString(), payload: { orderId: "ord-import-1" } };
assert.equal(handleWebhook(event).ignored, false);
assert.equal(handleWebhook(event).ignored, true);

console.log("system boundary tests passed");
