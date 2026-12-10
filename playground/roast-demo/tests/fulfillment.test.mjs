import assert from "node:assert/strict";
import { fulfillOrder } from "../dist/src/services/fulfillment-service.js";
import { getShipments } from "../dist/src/integrations/shipping-gateway.js";
import { listPayments } from "../dist/src/integrations/payment-gateway.js";
import { getInventoryAudit } from "../dist/src/services/inventory-service.js";

const result = await fulfillOrder("ord-1002");
assert.equal(result.orderId, "ord-1002");
assert.equal(result.shipmentIds.length, 1);
assert.equal(listPayments().at(-1)?.status, "captured");
assert.equal(getShipments("ord-1002").length, 1);
assert.equal(getInventoryAudit("ord-1002").length, 1);

console.log("fulfillment tests passed");
