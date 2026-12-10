import type { OrderStatus } from "../models.js";
import { setState } from "../state/operations-store.js";

const filters = document.querySelector<HTMLElement>("#filters");

export function mountFilters(
  onChange: (filter: { status?: OrderStatus; search: string }) => void,
) {
  if (!filters) return;
  filters.innerHTML = `
    <input id="order-search" placeholder="Search orders or customers" />
    <select id="order-status">
      <option value="">All statuses</option>
      <option value="pending">Pending</option>
      <option value="paid">Paid</option>
      <option value="picking">Picking</option>
      <option value="shipped">Shipped</option>
      <option value="cancelled">Cancelled</option>
    </select>
  `;
  const search = filters.querySelector<HTMLInputElement>("#order-search");
  const status = filters.querySelector<HTMLSelectElement>("#order-status");
  const update = () => {
    const next = {
      search: search?.value ?? "",
      status: (status?.value || undefined) as OrderStatus | undefined,
    };
    setState(next);
    onChange(next);
  };
  search?.addEventListener("input", update);
  status?.addEventListener("change", update);
}
