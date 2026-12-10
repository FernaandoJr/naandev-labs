import assert from "node:assert/strict";
import { OperationsController } from "../dist/src/controllers/operations-controller.js";

const controller = new OperationsController();
const dashboard = await controller.loadDashboard();

assert.equal(dashboard.counts.total, 3);
assert.equal(dashboard.rows.length, 3);
assert.equal(controller.search("acme")[0].id, "ord-1001");

const details = controller.getOrderDetails("ord-1001");
assert.equal(details.order.id, "ord-1001");
assert.equal(details.customer.name, "Acme Foods");
assert.equal(typeof details.sla, "number");
assert.equal(details.inventory.length, 2);

controller.setInternalNotesVisible(true);
assert.equal(controller.getOrderDetails("ord-1001").notes.length, 1);

console.log("operations-controller tests passed");

