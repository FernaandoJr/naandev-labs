import type { ApiContext, UserRole } from "../contracts/api-types.js";

const roleOrder: UserRole[] = ["viewer", "operator", "manager", "admin"];

const permissions: Record<UserRole, string[]> = {
  viewer: ["orders:read", "customers:read"],
  operator: [
    "orders:read",
    "orders:approve",
    "orders:ship",
    "customers:read",
    "notes:write",
  ],
  manager: [
    "orders:read",
    "orders:approve",
    "orders:ship",
    "orders:cancel",
    "orders:refund",
    "customers:read",
    "notes:write",
    "reports:read",
  ],
  admin: ["*"],
};

export function hasPermission(
  context: ApiContext,
  permission: string,
): boolean {
  const userPermissions = permissions[context.user.role] ?? [];
  return userPermissions.includes("*") || userPermissions.includes(permission);
}

export function requirePermission(
  context: ApiContext,
  permission: string,
): void {
  if (!hasPermission(context, permission)) {
    throw new Error(`User ${context.user.email} cannot perform ${permission}`);
  }
}

export function isAtLeastRole(context: ApiContext, role: UserRole): boolean {
  return roleOrder.indexOf(context.user.role) >= roleOrder.indexOf(role);
}

export function canReadCustomer(
  context: ApiContext,
  customerId: string,
): boolean {
  if (context.user.role === "admin" || context.user.role === "manager")
    return true;
  return (
    context.user.customerId === customerId ||
    hasPermission(context, "customers:read")
  );
}
