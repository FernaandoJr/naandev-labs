import { OperationsController } from "../controllers/operations-controller.js";
import { mountFilters } from "./filter-panel.js";
import { openOrderModal } from "./order-modal.js";
import { downloadDashboard } from "./export-button.js";

const controller = new OperationsController();
const table = document.querySelector<HTMLTableElement>("#orders");
const message = document.querySelector<HTMLElement>("#message");

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderRows(
  rows: Awaited<ReturnType<OperationsController["loadDashboard"]>>["rows"],
) {
  if (!table) return;
  table.innerHTML = rows
    .map(
      (row) => `
    <tr data-order-id="${row.orderId}" tabindex="0">
      <td>${escapeHtml(row.orderId)}</td>
      <td>${escapeHtml(row.customer)}</td>
      <td>${row.status}</td>
      <td>${row.total}</td>
      <td class="risk-${row.risk}">${row.risk}</td>
      <td>${row.notes}</td>
    </tr>
  `,
    )
    .join("");
  table
    .querySelectorAll<HTMLTableRowElement>("tr[data-order-id]")
    .forEach((row) => {
      row.addEventListener("click", () =>
        openOrderModal(row.dataset.orderId ?? ""),
      );
    });
}

async function refresh() {
  if (message) message.textContent = "Loading dashboard...";
  try {
    const dashboard = await controller.loadDashboard();
    renderRows(dashboard.rows);
    if (message)
      message.textContent = `${dashboard.counts.total} orders loaded at ${dashboard.refreshedAt}`;
  } catch (error) {
    if (message)
      message.textContent =
        error instanceof Error ? error.message : "Could not load dashboard";
  }
}

async function approveSelected(id: string) {
  try {
    await controller.approveAndNotify(id);
    await refresh();
  } catch (error) {
    if (message)
      message.textContent =
        error instanceof Error ? error.message : "Could not approve order";
  }
}

async function shipSelected(id: string) {
  try {
    await controller.shipAndClose(id);
    await refresh();
  } catch (error) {
    if (message)
      message.textContent =
        error instanceof Error ? error.message : "Could not ship order";
  }
}

document.querySelector("#refresh")?.addEventListener("click", refresh);
document
  .querySelector("#download")
  ?.addEventListener("click", downloadDashboard);
document
  .querySelector("#approve")
  ?.addEventListener("click", () => void approveSelected("ord-1001"));
document
  .querySelector("#ship")
  ?.addEventListener("click", () => void shipSelected("ord-1002"));
mountFilters((filter) => {
  const orders = controller
    .search(filter.search)
    .filter((order) => !filter.status || order.status === filter.status);
  renderRows(
    orders
      .map((order) => controller.getOrderDetails(order.id))
      .map((detail) => ({
        orderId: detail.order.id,
        customer: detail.customer?.name ?? "Unknown",
        status: detail.order.status.toUpperCase(),
        total: String(detail.order.total),
        ageInDays: 0,
        risk: "medium" as const,
        notes: detail.notes.length,
      })),
  );
});
void refresh();
