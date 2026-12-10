import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { customers, inventory, orders } from "./data.js";
import {
  buildDashboardRows,
  getInventoryWarnings,
} from "./services/report-service.js";
import { exportDashboardCsv } from "./services/export-service.js";
import { setState } from "./state/operations-store.js";
import type { Order, OrderStatus } from "./models.js";
import "./styles.css";

type IconName =
  | "grid"
  | "package"
  | "users"
  | "pulse"
  | "settings"
  | "search"
  | "download"
  | "refresh"
  | "arrow"
  | "warning"
  | "close";

const iconPaths: Record<IconName, string> = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  package:
    '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21"/>',
  users:
    '<path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7" r="3.5"/><path d="M17 11a3.5 3.5 0 0 0 0-7M21 20v-1.5a4 4 0 0 0-3-3.87"/>',
  pulse: '<path d="M3 12h4l2.2-7 4.1 14 2.2-7H21"/>',
  settings:
    '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 1 1-4 0v-.2A2 2 0 0 0 5.8 18l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A2 2 0 0 0 1.6 12H1.5a2 2 0 1 1 0-4h.2a2 2 0 0 0 1.4-3.4L3 4.5a2 2 0 1 1 2.8-2.8l.1.1A2 2 0 0 0 9.3.4h.2a2 2 0 1 1 4 0v.2A2 2 0 0 0 16.9 2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A2 2 0 0 0 21.1 8h.2a2 2 0 1 1 0 4h-.2a2 2 0 0 0-1.7 3Z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
  download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16"/>',
  refresh:
    '<path d="M20 11a8 8 0 0 0-14.6-4L3 9m0 0V4m0 5h5M4 13a8 8 0 0 0 14.6 4L21 15m0 0v5m0-5h-5"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  warning: '<path d="m12 3 9 17H3L12 3Z"/><path d="M12 9v4m0 3v.1"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: iconPaths[name] }}
    />
  );
}

function statusLabel(status: string) {
  return status.charAt(0) + status.slice(1).toLowerCase();
}
function riskTone(risk: string) {
  return risk === "high" ? "danger" : risk === "medium" ? "amber" : "calm";
}
function formatCurrency(value: number | string) {
  const numeric =
    typeof value === "string" ? Number(value.replace(/[^0-9.-]/g, "")) : value;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(numeric);
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">OC</span>
        <span>
          ops<span className="brand-muted">/</span>center
        </span>
      </div>
      <div className="workspace-switch">
        <span className="workspace-dot" />
        <span>
          <small>Workspace</small>
          <strong>Northstar Ops</strong>
        </span>
        <span className="chevron">⌄</span>
      </div>
      <nav className="nav" aria-label="Primary navigation">
        <p className="nav-label">Workspace</p>
        <button className="nav-item is-active">
          <Icon name="grid" />
          <span>Overview</span>
          <kbd>⌘ 1</kbd>
        </button>
        <button className="nav-item">
          <Icon name="package" />
          <span>Orders</span>
          <span className="nav-count">{orders.length}</span>
        </button>
        <button className="nav-item">
          <Icon name="users" />
          <span>Customers</span>
        </button>
        <button className="nav-item">
          <Icon name="pulse" />
          <span>Performance</span>
        </button>
        <p className="nav-label nav-label-spaced">System</p>
        <button className="nav-item">
          <Icon name="settings" />
          <span>Settings</span>
        </button>
      </nav>
      <div className="sidebar-bottom">
        <div className="system-status">
          <span className="status-pulse" />
          <span>
            <strong>All systems operational</strong>
            <small>Updated 2 min ago</small>
          </span>
        </div>
        <div className="profile">
          <span className="avatar">FM</span>
          <span>
            <strong>Fernanda M.</strong>
            <small>Operations lead</small>
          </span>
          <span className="dots">•••</span>
        </div>
      </div>
    </aside>
  );
}

function KpiGrid() {
  const attention = orders.filter((order) =>
    ["pending", "picking"].includes(order.status),
  ).length;
  const shipped = orders.filter((order) => order.status === "shipped").length;
  const value = orders.reduce((sum, order) => sum + order.total, 0);
  return (
    <section className="kpi-grid" aria-label="Key metrics">
      <article className="kpi kpi-primary">
        <div className="kpi-top">
          <span>Open orders</span>
          <span className="kpi-icon">
            <Icon name="package" />
          </span>
        </div>
        <strong>{orders.length}</strong>
        <div className="kpi-foot">
          <span className="trend-up">↑ 12%</span>
          <span>vs. last week</span>
        </div>
      </article>
      <article className="kpi">
        <div className="kpi-top">
          <span>Needs attention</span>
          <span className="kpi-icon icon-amber">
            <Icon name="warning" />
          </span>
        </div>
        <strong>{attention}</strong>
        <div className="kpi-foot">
          <span className="trend-warn">Action recommended</span>
        </div>
      </article>
      <article className="kpi">
        <div className="kpi-top">
          <span>Shipped today</span>
          <span className="kpi-icon icon-cyan">
            <Icon name="arrow" />
          </span>
        </div>
        <strong>{shipped}</strong>
        <div className="kpi-foot">
          <span className="trend-up">↑ 8%</span>
          <span>vs. yesterday</span>
        </div>
      </article>
      <article className="kpi">
        <div className="kpi-top">
          <span>Order value</span>
          <span className="kpi-icon icon-violet">$</span>
        </div>
        <strong>{formatCurrency(value)}</strong>
        <div className="kpi-foot">
          <span className="trend-up">↑ 18%</span>
          <span>this week</span>
        </div>
      </article>
    </section>
  );
}

function OrdersSection({
  activeStatus,
  searchTerm,
  setActiveStatus,
  setSearchTerm,
  onSelect,
  onRefresh,
  onDownload,
}: {
  activeStatus: OrderStatus | "all";
  searchTerm: string;
  setActiveStatus: (value: OrderStatus | "all") => void;
  setSearchTerm: (value: string) => void;
  onSelect: (id: string) => void;
  onRefresh: () => void;
  onDownload: () => void;
}) {
  const statuses: Array<OrderStatus | "all"> = [
    "all",
    "pending",
    "paid",
    "picking",
    "shipped",
  ];
  const rows = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    return buildDashboardRows(
      activeStatus === "all" ? undefined : activeStatus,
    ).filter(
      (row) =>
        !normalized ||
        `${row.orderId} ${row.customer} ${row.status}`
          .toLowerCase()
          .includes(normalized),
    );
  }, [activeStatus, searchTerm]);
  return (
    <section className="orders-section panel">
      <div className="section-head">
        <div>
          <span className="section-kicker">LIVE QUEUE</span>
          <h2>Order operations</h2>
          <p>Keep every handoff moving before the customer has to ask.</p>
        </div>
        <button className="button button-quiet" onClick={onDownload}>
          <Icon name="download" /> Export view
        </button>
      </div>
      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search order, customer, status"
            aria-label="Search orders"
          />
        </div>
        <div className="status-tabs" role="tablist">
          {statuses.map((status) => (
            <button
              className={`tab ${activeStatus === status ? "is-active" : ""}`}
              key={status}
              onClick={() => setActiveStatus(status)}
              role="tab"
              aria-selected={activeStatus === status}
            >
              {status === "all" ? "All orders" : statusLabel(status)}
            </button>
          ))}
        </div>
        <button
          className="button button-icon"
          onClick={onRefresh}
          title="Refresh data"
          aria-label="Refresh data"
        >
          <Icon name="refresh" />
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Value</th>
              <th>Age</th>
              <th>Risk</th>
              <th>Notes</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row) => (
                <tr
                  key={row.orderId}
                  onClick={() => onSelect(row.orderId)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") onSelect(row.orderId);
                  }}
                  data-order-id={row.orderId}
                  tabIndex={0}
                >
                  <td>
                    <strong className="order-id">{row.orderId}</strong>
                    <small>Created in operations</small>
                  </td>
                  <td>
                    <span className="customer-cell">
                      <span className="customer-avatar">
                        {row.customer.slice(0, 2).toUpperCase()}
                      </span>
                      {row.customer}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status-chip status-${row.status.toLowerCase()}`}
                    >
                      <i />
                      {statusLabel(row.status)}
                    </span>
                  </td>
                  <td className="amount">{row.total}</td>
                  <td>{row.ageInDays}d</td>
                  <td>
                    <span className={`risk risk-${riskTone(row.risk)}`}>
                      <i />
                      {row.risk}
                    </span>
                  </td>
                  <td>
                    <span className="note-count">{row.notes}</span>
                  </td>
                  <td>
                    <button
                      className="row-arrow"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelect(row.orderId);
                      }}
                      aria-label={`Open ${row.orderId}`}
                    >
                      <Icon name="arrow" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8}>
                  <div className="empty-state">
                    <Icon name="search" />
                    <strong>No orders match this view</strong>
                    <small>Try another search or status filter.</small>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          Showing <strong>{rows.length}</strong> of{" "}
          <strong>{orders.length}</strong> orders
        </span>
        <span>Synced from local operations store</span>
      </div>
    </section>
  );
}

function Insights() {
  const warnings = getInventoryWarnings();
  const topCustomers = [...customers]
    .map((customer) => ({
      ...customer,
      count: orders.filter((order) => order.customerId === customer.id).length,
    }))
    .sort((a, b) => b.count - a.count);
  return (
    <div className="insights-grid">
      <section className="panel insight-panel">
        <div className="section-head compact">
          <div>
            <span className="section-kicker">INVENTORY</span>
            <h2>Stock watch</h2>
          </div>
          <button className="text-button">
            View inventory <Icon name="arrow" />
          </button>
        </div>
        <div className="inventory-list">
          {inventory.map((item) => {
            const available = item.available - item.reserved;
            const level =
              available <= 2 ? "low" : available <= 5 ? "medium" : "good";
            return (
              <div className="inventory-row" key={item.sku}>
                <span className="inventory-icon">
                  <Icon name="package" />
                </span>
                <span className="inventory-name">
                  <strong>{item.sku}</strong>
                  <small>{item.reserved} reserved</small>
                </span>
                <span className={`stock-value stock-${level}`}>
                  {available} <small>available</small>
                </span>
                <span className="stock-line">
                  <i
                    style={{
                      width: `${Math.min(100, (available / item.available) * 100)}%`,
                    }}
                  />
                </span>
              </div>
            );
          })}
        </div>
        {warnings.length ? (
          <div className="warning-callout">
            <Icon name="warning" />
            <span>
              <strong>
                {warnings.length} inventory{" "}
                {warnings.length === 1 ? "item needs" : "items need"} attention
              </strong>
              <small>{warnings[0]}</small>
            </span>
          </div>
        ) : null}
      </section>
      <section className="panel insight-panel">
        <div className="section-head compact">
          <div>
            <span className="section-kicker">CUSTOMER MIX</span>
            <h2>Account pulse</h2>
          </div>
          <button className="text-button">
            All customers <Icon name="arrow" />
          </button>
        </div>
        <div className="customer-list">
          {topCustomers.map((customer, index) => (
            <div className="customer-row" key={customer.id}>
              <span className="rank">0{index + 1}</span>
              <span className="customer-avatar large">
                {customer.name.slice(0, 2).toUpperCase()}
              </span>
              <span className="customer-name">
                <strong>{customer.name}</strong>
                <small>{customer.tier} account</small>
              </span>
              <span className="customer-orders">
                {customer.count}
                <small>orders</small>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function OrderDrawer({
  order,
  onClose,
  onAction,
}: {
  order: Order;
  onClose: () => void;
  onAction: () => void;
}) {
  const customer = customers.find((item) => item.id === order.customerId);
  return (
    <div
      className="drawer-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="order-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <button
          className="drawer-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <Icon name="close" />
        </button>
        <span className="section-kicker">ORDER DETAILS</span>
        <h2 id="drawer-title">{order.id}</h2>
        <span className={`status-chip status-${order.status}`}>
          <i />
          {statusLabel(order.status)}
        </span>
        <div className="drawer-customer">
          <span className="customer-avatar large">
            {customer?.name.slice(0, 2).toUpperCase() ?? "??"}
          </span>
          <span>
            <strong>{customer?.name ?? "Unknown customer"}</strong>
            <small>{customer?.email ?? "No email"}</small>
          </span>
        </div>
        <dl className="detail-list">
          <div>
            <dt>Total value</dt>
            <dd>{formatCurrency(order.total)}</dd>
          </div>
          <div>
            <dt>Priority</dt>
            <dd>{order.priority ?? "Normal"}</dd>
          </div>
          <div>
            <dt>Items</dt>
            <dd>
              {order.items.reduce((sum, item) => sum + item.quantity, 0)} units
            </dd>
          </div>
          <div>
            <dt>Created</dt>
            <dd>
              {new Date(order.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </dd>
          </div>
        </dl>
        <div className="drawer-actions">
          <button className="button button-primary" onClick={onAction}>
            {order.status === "paid"
              ? "Approve order"
              : order.status === "picking"
                ? "Mark as shipped"
                : "View workflow"}{" "}
            <Icon name="arrow" />
          </button>
          <button className="button button-quiet">Add internal note</button>
        </div>
        <p className="drawer-footnote">
          Changes are simulated in the local operations store.
        </p>
      </aside>
    </div>
  );
}

function App() {
  const [activeStatus, setActiveStatus] = useState<OrderStatus | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string>();
  const [notice, setNotice] = useState("Last sync completed just now");
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  useEffect(() => {
    setState({
      search: searchTerm,
      status: activeStatus === "all" ? undefined : activeStatus,
    });
  }, [activeStatus, searchTerm]);

  function refresh() {
    setNotice("Refreshing local data…");
    window.setTimeout(() => setNotice("Last sync completed just now"), 450);
  }
  function download() {
    const blob = new Blob([exportDashboardCsv()], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "northstar-operations.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    setNotice("CSV export downloaded");
  }
  return (
    <>
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <span>/</span>
            <strong>Overview</strong>
          </div>
          <div className="topbar-actions">
            <span className="sync-status">
              <i />
              {notice}
            </span>
            <button className="top-icon" aria-label="Notifications">
              <Icon name="warning" />
              <b />
            </button>
            <span className="top-avatar">FM</span>
          </div>
        </header>
        <div className="page-content">
          <div className="page-heading">
            <div>
              <span className="section-kicker">TUESDAY · MAY 14, 2025</span>
              <h1>Good morning, Fernanda</h1>
              <p>Here is what needs your attention across Northstar Ops.</p>
            </div>
            <button
              className="button button-primary"
              onClick={() =>
                setNotice("Order creation is available in the full console")
              }
            >
              Create order <Icon name="arrow" />
            </button>
          </div>
          <KpiGrid />
          <OrdersSection
            activeStatus={activeStatus}
            searchTerm={searchTerm}
            setActiveStatus={setActiveStatus}
            setSearchTerm={setSearchTerm}
            onSelect={setSelectedOrderId}
            onRefresh={refresh}
            onDownload={download}
          />
          <Insights />
        </div>
      </main>
      {selectedOrder ? (
        <OrderDrawer
          order={selectedOrder}
          onClose={() => setSelectedOrderId(undefined)}
          onAction={() => setNotice("Workflow action queued for review")}
        />
      ) : null}
    </>
  );
}

createRoot(document.querySelector("#app")!).render(<App />);
