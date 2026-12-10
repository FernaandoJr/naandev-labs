import assert from "node:assert/strict";
import { fakeUser, createSession, getContext } from "../dist/src/auth/session-service.js";
import { route } from "../dist/src/api/router.js";

const manager = fakeUser("manager-1", "manager");
const context = getContext(createSession(manager), "10.0.0.8");

const list = await route(context, { method: "GET", path: "/orders", query: { pageSize: "2" } });
assert.equal(list.ok, true);
assert.equal(list.data.items.length, 2);
assert.equal(list.data.hasNext, true);

const detail = await route(context, { method: "GET", path: "/orders/ord-1002" });
assert.equal(detail.ok, true);
assert.equal(detail.data.id, "ord-1002");

const denied = await route(getContext(createSession(fakeUser("viewer-1", "viewer"))), {
  method: "PATCH",
  path: "/orders/ord-1002",
  body: { status: "cancelled" }
});
assert.equal(denied.ok, false);
assert.equal(denied.status, 422);

const exportResult = await route(context, { method: "GET", path: "/exports", query: { dashboard: "true" } });
assert.equal(exportResult.ok, true);
assert.match(exportResult.data, /order_id,customer,status/);

console.log("api routes tests passed");
