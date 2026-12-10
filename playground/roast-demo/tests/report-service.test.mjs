import assert from "node:assert/strict";
import { buildDashboardRows, getInventoryWarnings } from "../dist/src/services/report-service.js";

const rows = buildDashboardRows();
assert.equal(rows.length, 3);
assert.equal(rows[0].customer, "Acme Foods");
assert.match(rows[0].total, /\$/);
assert.ok(["low", "medium", "high"].includes(rows[0].risk));
assert.ok(Array.isArray(getInventoryWarnings()));

console.log("report-service tests passed");

