import { exportDashboardCsv } from "../services/export-service.js";

export function downloadDashboard() {
  const blob = new Blob([exportDashboardCsv()], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ops-dashboard-${new Date().toISOString()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
