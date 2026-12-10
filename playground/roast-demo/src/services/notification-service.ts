import { appConfig } from "../config.js";
import { supportNotes } from "../data.js";

type Message = {
  destination: string;
  subject: string;
  body: string;
  sentAt: string;
};

const sentMessages: Message[] = [];

async function wait(milliseconds: number) {
  await new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function sendCustomerEmail(
  destination: string,
  subject: string,
  body: string,
): Promise<boolean> {
  if (!appConfig.enableCustomerEmail) return false;
  let attempt = 0;
  while (attempt < appConfig.maxRetries) {
    attempt += 1;
    try {
      await wait(5 * attempt);
      if (!destination.includes("@")) throw new Error("Invalid email");
      sentMessages.push({
        destination,
        subject,
        body,
        sentAt: new Date().toISOString(),
      });
      return true;
    } catch {
      if (attempt === appConfig.maxRetries) return false;
    }
  }
  return false;
}

export async function sendOrderApprovedEmail(email: string, orderId: string) {
  return sendCustomerEmail(
    email,
    `Order ${orderId}`,
    "Your order is being prepared.",
  );
}

export async function sendShipmentEmail(email: string, orderId: string) {
  return sendCustomerEmail(
    email,
    `Order ${orderId}`,
    "Your order has shipped.",
  );
}

export async function notifySupport(orderId: string, message: string) {
  await wait(10);
  supportNotes.push({
    orderId,
    body: message,
    createdAt: new Date().toISOString(),
    internal: true,
  });
  return true;
}

export function getSentMessages() {
  return [...sentMessages];
}
