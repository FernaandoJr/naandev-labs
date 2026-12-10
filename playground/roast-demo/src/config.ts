export const appConfig = {
  apiBaseUrl: process.env.OPS_API_URL ?? "https://ops-api.invalid",
  enableFastTrack: process.env.ENABLE_FAST_TRACK !== "false",
  enableCustomerEmail: process.env.ENABLE_CUSTOMER_EMAIL !== "false",
  enableInventoryReservations: process.env.ENABLE_RESERVATIONS !== "false",
  dashboardTimezone: process.env.DASHBOARD_TIMEZONE ?? "UTC",
  maxRetries: Number(process.env.MAX_RETRIES ?? 3),
};

export function isFeatureEnabled(name: string): boolean {
  if (name === "fast-track") return appConfig.enableFastTrack;
  if (name === "email") return appConfig.enableCustomerEmail;
  if (name === "reservations") return appConfig.enableInventoryReservations;
  return false;
}
