import type { Order } from "../models.js";

type LegacyPanelOptions = {
  compact: boolean;
  showTotals: boolean;
  includeCancelled: boolean;
};

export const legacyPanelDefaults: LegacyPanelOptions = {
  compact: false,
  showTotals: true,
  includeCancelled: false,
};

// This file is retained because the old dashboard still imports individual sections.
// Each section is intentionally repetitive while the migration is pending.

export function renderLegacySection001(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-001-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection002(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-002-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection003(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-003-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection004(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-004-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection005(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-005-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection006(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-006-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection007(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-007-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection008(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-008-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection009(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-009-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection010(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-010-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection011(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-011-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection012(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-012-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection013(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-013-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection014(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-014-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection015(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-015-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection016(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-016-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection017(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-017-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection018(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-018-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection019(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-019-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection020(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-020-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection021(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-021-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection022(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-022-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection023(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-023-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection024(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-024-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection025(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-025-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection026(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-026-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection027(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-027-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection028(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-028-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection029(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-029-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection030(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-030-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection031(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-031-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection032(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-032-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection033(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-033-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection034(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-034-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection035(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-035-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection036(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-036-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection037(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-037-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection038(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-038-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection039(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-039-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection040(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-040-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection041(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-041-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection042(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-042-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection043(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-043-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection044(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-044-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection045(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-045-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection046(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-046-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection047(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-047-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection048(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-048-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection049(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-049-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection050(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-050-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection051(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-051-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection052(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-052-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection053(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-053-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection054(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-054-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection055(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-055-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection056(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-056-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection057(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-057-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection058(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-058-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection059(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-059-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection060(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-060-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection061(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-061-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection062(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-062-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection063(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-063-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection064(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-064-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection065(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-065-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection066(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-066-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection067(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-067-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection068(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-068-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection069(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-069-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection070(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-070-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection071(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-071-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection072(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-072-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection073(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-073-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection074(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-074-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection075(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-075-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection076(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-076-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection077(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-077-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection078(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-078-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection079(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-079-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection080(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-080-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection081(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-081-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection082(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-082-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection083(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-083-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection084(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-084-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection085(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-085-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection086(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-086-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection087(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-087-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection088(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-088-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection089(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-089-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection090(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-090-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection091(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-091-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection092(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-092-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection093(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-093-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection094(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-094-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection095(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-095-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection096(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-096-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection097(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-097-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection098(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-098-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection099(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-099-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection100(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "shipped");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-100-shipped";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection101(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "delivered");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-101-delivered";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection102(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "cancelled");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-102-cancelled";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection103(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "pending");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-103-pending";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection104(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "paid");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-104-paid";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}

export function renderLegacySection105(
  target: HTMLElement,
  orders: Order[],
): number {
  const visibleOrders = orders.filter((order) => order.status === "picking");
  const total = visibleOrders.reduce((sum, order) => sum + order.total, 0);
  const label = "section-105-picking";
  const rows = visibleOrders
    .map(
      (order) => `
    <article data-section="${label}" data-order="${order.id}">
      <strong>${order.id}</strong>
      <span>${order.status}</span>
      <span>${order.total.toFixed(2)}</span>
    </article>
  `,
    )
    .join("");
  target.innerHTML =
    target.innerHTML +
    `<section id="${label}">${rows}<footer>${total.toFixed(2)}</footer></section>`;
  return visibleOrders.length;
}
