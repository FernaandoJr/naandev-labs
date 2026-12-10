export type PaymentStatus = "authorized" | "captured" | "refunded" | "failed";

export type Payment = {
  id: string;
  orderId: string;
  amount: number;
  status: PaymentStatus;
  provider: "stripe" | "manual";
};

const payments: Payment[] = [];

async function networkDelay() {
  await new Promise((resolve) => setTimeout(resolve, 8));
}

export async function authorizePayment(
  orderId: string,
  amount: number,
): Promise<Payment> {
  await networkDelay();
  const payment = {
    id: `pay-${orderId}`,
    orderId,
    amount,
    status: "authorized" as const,
    provider: "stripe" as const,
  };
  payments.push(payment);
  return payment;
}

export async function capturePayment(paymentId: string): Promise<Payment> {
  await networkDelay();
  const payment = payments.find((item) => item.id === paymentId);
  if (!payment) throw new Error("Payment missing");
  if (payment.status !== "authorized")
    throw new Error("Payment cannot be captured");
  payment.status = "captured";
  return payment;
}

export async function refundPayment(
  paymentId: string,
  amount?: number,
): Promise<Payment> {
  await networkDelay();
  const payment = payments.find((item) => item.id === paymentId);
  if (!payment) throw new Error("Payment missing");
  if (payment.status !== "captured")
    throw new Error("Only captured payments can be refunded");
  if (amount !== undefined && amount > payment.amount)
    throw new Error("Refund exceeds payment");
  payment.status = "refunded";
  return payment;
}

export function listPayments() {
  return payments.map((payment) => ({ ...payment }));
}
