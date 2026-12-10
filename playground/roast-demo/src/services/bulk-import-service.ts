import type { CreateOrderInput } from "../contracts/api-types.js";
import { orderRepository } from "../repositories/order-repository.js";
import type { Order } from "../models.js";
import { increment } from "../observability/metrics.js";

export type ImportResult = {
  created: string[];
  skipped: string[];
  errors: Array<{ line: number; message: string }>;
};

function parseItems(value: string) {
  return value
    .split("|")
    .filter(Boolean)
    .map((item) => {
      const [sku = "", name = "", quantity = "", unitPrice = ""] =
        item.split(":");
      return {
        sku,
        name,
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
      };
    });
}

export function importOrdersCsv(
  csv: string,
  source: CreateOrderInput["source"] = "import",
): ImportResult {
  const result: ImportResult = { created: [], skipped: [], errors: [] };
  const lines = csv.split(/\r?\n/).filter(Boolean);
  lines.slice(1).forEach((line, index) => {
    const [id, customerId, items, priority, total, createdAt] = line.split(",");
    try {
      if (!id || !customerId || !items)
        throw new Error("id, customerId and items are required");
      if (orderRepository.findById(id)) {
        result.skipped.push(id);
        return;
      }
      const input = {
        customerId,
        items: parseItems(items),
        priority: priority as Order["priority"],
        source,
      };
      const order: Order = {
        id,
        customerId: input.customerId,
        items: input.items,
        priority: input.priority,
        total: Number(total),
        status: "pending",
        createdAt: createdAt || new Date().toISOString(),
        metadata: { source: input.source ?? "unknown" },
      };
      orderRepository.save(order);
      result.created.push(id);
      increment("orders.imported");
    } catch (cause) {
      result.errors.push({
        line: index + 2,
        message: cause instanceof Error ? cause.message : "Invalid import row",
      });
    }
  });
  return result;
}
