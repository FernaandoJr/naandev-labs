import { orders, supportNotes } from "../data.js";
import { cancelOrder, getOrder } from "./order-service.js";
import { notifySupport } from "./notification-service.js";

export type RefundRequest = {
  orderId: string;
  amount?: number;
  reason: string;
  requestedBy: string;
};

const refunds: Array<
  RefundRequest & { status: "pending" | "approved"; createdAt: string }
> = [];

export async function requestRefund(request: RefundRequest) {
  const order = getOrder(request.orderId);
  const amount = request.amount ?? order.total;
  if (amount <= 0 || amount > order.total)
    throw new Error("Invalid refund amount");
  const refund = {
    ...request,
    amount,
    status: "pending" as const,
    createdAt: new Date().toISOString(),
  };
  refunds.push(refund);
  await notifySupport(
    request.orderId,
    `Refund requested by ${request.requestedBy}: ${request.reason}`,
  );
  return refund;
}

export async function approveRefund(orderId: string) {
  const request = refunds.find(
    (item) => item.orderId === orderId && item.status === "pending",
  );
  if (!request) throw new Error("Pending refund not found");
  request.status = "approved";
  const order = getOrder(orderId);
  if (order.status !== "cancelled")
    cancelOrder(orderId, `Refund: ${request.reason}`);
  await notifySupport(orderId, "Refund approved and order cancelled");
  return request;
}

export function listRefunds() {
  return refunds.map((refund) => ({ ...refund }));
}

export function rebuildRefundReport() {
  return orders
    .filter((order) => order.status === "cancelled")
    .map((order) => ({
      orderId: order.id,
      notes: supportNotes.filter((note) => note.orderId === order.id).length,
    }));
}
