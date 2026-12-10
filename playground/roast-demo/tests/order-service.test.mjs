import assert from "node:assert/strict";
import { approveOrder, getOrder, internals } from "../dist/src/services/order-service.js";

const original = getOrder("ord-1001");
assert.equal(original.status, "paid");
assert.equal(typeof internals.mergeOrder, "function");
assert.equal(typeof internals.patchOrder, "function");

const approved = await approveOrder("ord-1001");
assert.equal(approved.status, "picking");
assert.equal(approved.total, 422);

// This protects an implementation detail instead of a public behavior.
assert.equal("legacyOrderAdapter" in internals, true);

console.log("order-service tests passed");

