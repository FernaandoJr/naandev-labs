import assert from "node:assert/strict";
import { fakeUser, createSession, getContext } from "../dist/src/auth/session-service.js";
import { hasPermission, isAtLeastRole } from "../dist/src/auth/permission-service.js";

const viewer = getContext(createSession(fakeUser("viewer", "viewer")));
const admin = getContext(createSession(fakeUser("admin", "admin")));

assert.equal(hasPermission(viewer, "orders:read"), true);
assert.equal(hasPermission(viewer, "orders:refund"), false);
assert.equal(hasPermission(admin, "anything:dangerous"), true);
assert.equal(isAtLeastRole(admin, "manager"), true);

console.log("permissions tests passed");
