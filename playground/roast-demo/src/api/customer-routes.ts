import type { ApiContext, ApiResult } from "../contracts/api-types.js";
import {
  canReadCustomer,
  requirePermission,
} from "../auth/permission-service.js";
import { customerRepository } from "../repositories/customer-repository.js";
import {
  addCustomerNote,
  getCustomerNotes,
} from "../services/customer-service.js";

function result<T>(context: ApiContext, data: T): ApiResult<T> {
  return { ok: true, status: 200, data, requestId: context.requestId };
}

function error<T>(
  context: ApiContext,
  message: string,
  status = 400,
): ApiResult<T> {
  return {
    ok: false,
    status,
    error: {
      code: "CUSTOMER_REQUEST_FAILED",
      message,
      requestId: context.requestId,
    },
  };
}

export function listCustomersRoute(
  context: ApiContext,
  search = "",
): ApiResult<ReturnType<typeof customerRepository.findAll>> {
  try {
    requirePermission(context, "customers:read");
    const normalized = search.toLowerCase().trim();
    const customers = customerRepository
      .findAll()
      .filter(
        (customer) =>
          !normalized ||
          `${customer.name} ${customer.email}`
            .toLowerCase()
            .includes(normalized),
      );
    return result(context, customers);
  } catch (cause) {
    return error(
      context,
      cause instanceof Error ? cause.message : "Customer list failed",
      403,
    );
  }
}

export function getCustomerRoute(
  context: ApiContext,
  customerId: string,
): ApiResult<ReturnType<typeof customerRepository.findById>> {
  try {
    if (!canReadCustomer(context, customerId))
      throw new Error("Customer is outside the current account");
    const customer = customerRepository.findById(customerId);
    if (!customer) return error(context, "Customer not found", 404);
    return result(context, customer);
  } catch (cause) {
    return error(
      context,
      cause instanceof Error ? cause.message : "Customer request failed",
      403,
    );
  }
}

export function addNoteRoute(
  context: ApiContext,
  customerId: string,
  orderId: string,
  body: string,
): ApiResult<ReturnType<typeof addCustomerNote>> {
  try {
    requirePermission(context, "notes:write");
    if (!canReadCustomer(context, customerId))
      throw new Error("Customer is outside the current account");
    return result(context, addCustomerNote(customerId, orderId, body));
  } catch (cause) {
    return error(
      context,
      cause instanceof Error ? cause.message : "Could not add note",
      422,
    );
  }
}

export function listNotesRoute(
  context: ApiContext,
  customerId: string,
  orderId: string,
): ApiResult<ReturnType<typeof getCustomerNotes>> {
  try {
    requirePermission(context, "customers:read");
    if (!canReadCustomer(context, customerId))
      throw new Error("Customer is outside the current account");
    return result(context, getCustomerNotes(customerId, orderId));
  } catch (cause) {
    return error(
      context,
      cause instanceof Error ? cause.message : "Could not load notes",
      403,
    );
  }
}
