import { OperationsController } from "../controllers/operations-controller.js";
import { addNoteFromPanel } from "./details-panel.js";

const modal = document.querySelector<HTMLDialogElement>("#order-modal");
const controller = new OperationsController();

export function openOrderModal(orderId: string) {
  if (!modal) return;
  const details = controller.getOrderDetails(orderId);
  modal.innerHTML = `
    <form method="dialog">
      <button aria-label="Close">×</button>
      <h2>${details.customer?.name ?? "Unknown"}</h2>
      <p>${details.order.id} · ${details.order.status}</p>
      <textarea id="order-note" placeholder="Internal note"></textarea>
      <button id="save-note" type="button">Save note</button>
    </form>
  `;
  modal.querySelector("#save-note")?.addEventListener("click", () => {
    const body =
      modal.querySelector<HTMLTextAreaElement>("#order-note")?.value ?? "";
    addNoteFromPanel(details.order.id, details.order.customerId, body);
    modal.close();
  });
  modal.showModal();
}
