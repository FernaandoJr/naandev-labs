type FulfillmentAudit = {
  orderId: string;
  action: string;
  at: string;
  details?: Record<string, string>;
};

const events: FulfillmentAudit[] = [];

export function recordAudit(
  orderId: string,
  action: string,
  details?: Record<string, string>,
) {
  const event = { orderId, action, at: new Date().toISOString(), details };
  events.push(event);
  return event;
}

export function auditEventsForOrder(orderId: string) {
  return events.filter((event) => event.orderId === orderId);
}

export function clearFulfillmentAudit() {
  events.length = 0;
}
