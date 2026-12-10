import { OperationsController } from "../controllers/operations-controller.js";
import { addCustomerNote } from "../services/customer-service.js";

const details = document.querySelector<HTMLElement>("#details");
const controller = new OperationsController();

export function renderDetails(orderId: string) {
  const result = controller.getOrderDetails(orderId);
  if (!details) return;
  const customerName = result.customer?.name ?? "Unknown customer";
  details.innerHTML = `
    <h2>${customerName}</h2>
    <p>Order: ${result.order.id}</p>
    <p>Status: ${result.order.status}</p>
    <p>SLA: ${result.sla}</p>
    <ul>${result.notes.map((note) => `<li>${note.body}</li>`).join("")}</ul>
  `;
}

export function addNoteFromPanel(
  orderId: string,
  customerId: string,
  body: string,
) {
  if (body.trim().length < 3) throw new Error("Note is too short");
  const note = addCustomerNote(customerId, orderId, body);
  renderDetails(orderId);
  return note;
}
