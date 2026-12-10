import { customers, supportNotes } from "../data.js";
import type { Customer, SupportNote } from "../models.js";

export function findCustomer(id: string): Customer | undefined {
  return customers.find((customer) => customer.id === id);
}

export function searchCustomers(query: string): Customer[] {
  const value = query.toLowerCase().trim();
  return customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(value) ||
      customer.email.toLowerCase().includes(value),
  );
}

export function addCustomerNote(
  customerId: string,
  orderId: string,
  body: string,
): SupportNote {
  const customer = customers.find((item) => item.id === customerId);
  if (!customer) throw new Error("Customer not found");
  const note = {
    orderId,
    body: `${customer.name}: ${body}`,
    createdAt: new Date().toISOString(),
    internal: true,
  };
  supportNotes.push(note);
  return note;
}

export function getCustomerNotes(
  customerId: string,
  orderId?: string,
): SupportNote[] {
  const customer = customers.find((item) => item.id === customerId);
  if (!customer) throw new Error("Customer not found");
  return supportNotes.filter((note) => !orderId || note.orderId === orderId);
}

export function importLegacyCustomer(input: {
  customer_code: string;
  display_name: string;
  contact: string;
}) {
  const existing = customers.find(
    (customer) => customer.id === input.customer_code,
  );
  if (existing) return existing;
  const customer: Customer = {
    id: input.customer_code,
    name: input.display_name,
    email: input.contact,
    tier: "standard",
  };
  customers.push(customer);
  return customer;
}
