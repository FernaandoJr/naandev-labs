import type { ApiContext, ApiUser, UserRole } from "../contracts/api-types.js";

const sessions = new Map<string, ApiUser>();

export function createSession(user: ApiUser): string {
  const token = `session-${user.id}-${Date.now()}`;
  sessions.set(token, user);
  return token;
}

export function getContext(token: string, ip = "127.0.0.1"): ApiContext {
  const user = sessions.get(token);
  if (!user) throw new Error("Session expired");
  return { requestId: `req-${Date.now()}`, user, ip };
}

export function impersonate(admin: ApiUser, target: ApiUser): ApiContext {
  if (admin.role !== "admin") throw new Error("Only admins can impersonate");
  return { requestId: `imp-${Date.now()}`, user: target, ip: "admin-console" };
}

export function fakeUser(id: string, role: UserRole): ApiUser {
  return { id, email: `${id}@ops.test`, role };
}
