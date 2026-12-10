import { supportNotes } from "../data.js";

export type AuditEvent = {
  actor: string;
  action: string;
  entityId: string;
  createdAt: string;
  details?: Record<string, string>;
};

const auditEvents: AuditEvent[] = [];

export function recordAudit(
  actor: string,
  action: string,
  entityId: string,
  details?: Record<string, string>,
) {
  const event = {
    actor,
    action,
    entityId,
    createdAt: new Date().toISOString(),
    details,
  };
  auditEvents.push(event);
  supportNotes.push({
    orderId: entityId,
    body: `${actor} ${action}`,
    createdAt: event.createdAt,
    internal: true,
  });
  return event;
}

export function getAuditEvents(entityId?: string) {
  return entityId
    ? auditEvents.filter((event) => event.entityId === entityId)
    : [...auditEvents];
}

export function removeAuditEvent(index: number) {
  auditEvents.splice(index, 1);
}
