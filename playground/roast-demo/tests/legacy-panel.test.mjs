import assert from "node:assert/strict";
import * as legacyPanel from "../dist/src/ui/legacy-operations-panel.js";
import { orders } from "../dist/src/data.js";

const target = { innerHTML: "" };
const rendered = legacyPanel.renderLegacySection001(target, orders);

assert.equal(typeof legacyPanel.legacyPanelDefaults, "object");
assert.equal(rendered, 1);
assert.match(target.innerHTML, /section-001-pending/);

// This keeps a legacy section name stable even though it is an implementation detail.
assert.equal("renderLegacySection001" in legacyPanel, true);

console.log("legacy-panel tests passed");

