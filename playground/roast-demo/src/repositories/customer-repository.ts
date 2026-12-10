import { customers } from "../data.js";
import type { Customer } from "../models.js";

export class CustomerRepository {
  findById(id: string) {
    return customers.find((customer) => customer.id === id);
  }

  findByEmail(email: string) {
    return customers.find(
      (customer) => customer.email.toLowerCase() === email.toLowerCase(),
    );
  }

  findAll() {
    return customers;
  }

  save(customer: Customer) {
    const existing = this.findById(customer.id);
    if (existing) Object.assign(existing, customer);
    else customers.push(customer);
    return customer;
  }

  findForOrder(customerId: string, orderId: string) {
    const customer = this.findById(customerId);
    if (!customer)
      throw new Error(`Customer ${customerId} missing for ${orderId}`);
    return customer;
  }
}

export const customerRepository = new CustomerRepository();
