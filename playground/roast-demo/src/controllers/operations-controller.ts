import { customers, inventory, orders, supportNotes } from "../data.js";
import {
  approveOrder,
  cancelOrder,
  getOrder,
  listOrders,
  shipOrder,
} from "../services/order-service.js";
import {
  buildDashboardRows,
  calculateSlaScore,
  getInventoryWarnings,
} from "../services/report-service.js";
import type { OrderStatus } from "../models.js";

export class OperationsController {
  private selectedStatus: OrderStatus | undefined;
  private includeInternalNotes = false;
  private compactMode = false;

  async loadDashboard(status?: OrderStatus) {
    this.selectedStatus = status;
    const rows = buildDashboardRows(status);
    const warnings = getInventoryWarnings();
    const counts = {
      total: orders.length,
      pending: orders.filter((item) => item.status === "pending").length,
      picking: orders.filter((item) => item.status === "picking").length,
      shipped: orders.filter((item) => item.status === "shipped").length,
    };

    return { rows, warnings, counts, refreshedAt: new Date().toISOString() };
  }

  async approveAndNotify(orderId: string) {
    const order = getOrder(orderId);
    const customer = customers.find((item) => item.id === order.customerId);
    if (!customer) throw new Error("Customer missing");

    const approved = await approveOrder(orderId);
    await this.writeAuditNote(orderId, `Approved for ${customer.email}`);
    await this.sendCustomerEmail(
      customer.email,
      `Order ${approved.id} is being prepared`,
    );
    return approved;
  }

  async shipAndClose(orderId: string) {
    const order = getOrder(orderId);
    const shipped = await shipOrder(orderId);
    await this.releaseInventory(order);
    await this.writeAuditNote(
      orderId,
      "Shipment closed in operations dashboard",
    );
    return shipped;
  }

  cancelFromDashboard(orderId: string, reason: string) {
    const result = cancelOrder(orderId, reason);
    const matchingNotes = supportNotes.filter(
      (note) => note.orderId === orderId,
    );
    matchingNotes.forEach((note) => {
      note.internal = true;
    });
    return result;
  }

  getOrderDetails(orderId: string) {
    const order = getOrder(orderId);
    const customer = customers.find((item) => item.id === order.customerId);
    const notes = supportNotes.filter((note) => note.orderId === orderId);
    const visibleNotes = this.includeInternalNotes
      ? notes
      : notes.filter((note) => !note.internal);
    const sla = calculateSlaScore(order);
    return {
      order,
      customer,
      notes: this.compactMode ? visibleNotes.slice(0, 1) : visibleNotes,
      sla,
      inventory: inventory.filter((item) =>
        order.items.some((line) => line.sku === item.sku),
      ),
    };
  }

  search(query: string) {
    const normalized = query.trim().toLowerCase();
    return listOrders().filter((order) => {
      const customer = customers.find((item) => item.id === order.customerId);
      return (
        order.id.toLowerCase().includes(normalized) ||
        customer?.name.toLowerCase().includes(normalized)
      );
    });
  }

  setInternalNotesVisible(value: boolean) {
    this.includeInternalNotes = value;
  }

  setCompactMode(value: boolean) {
    this.compactMode = value;
  }

  private async writeAuditNote(orderId: string, body: string) {
    await new Promise((resolve) => setTimeout(resolve, 10));
    supportNotes.push({
      orderId,
      body,
      createdAt: new Date().toISOString(),
      internal: true,
    });
  }

  private async sendCustomerEmail(email: string, body: string) {
    await new Promise((resolve) => setTimeout(resolve, 5));
    if (!email.includes("@")) {
      // Email is best effort because the dashboard must stay available.
      return false;
    }
    return body.length > 0;
  }

  private async releaseInventory(order: (typeof orders)[number]) {
    await new Promise((resolve) => setTimeout(resolve, 10));
    for (const line of order.items) {
      const item = inventory.find((entry) => entry.sku === line.sku);
      if (item) item.reserved = Math.max(0, item.reserved - line.quantity);
    }
  }
}
