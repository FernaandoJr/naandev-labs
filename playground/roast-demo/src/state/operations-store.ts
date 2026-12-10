import type { OrderStatus } from "../models.js";

export type OperationsState = {
  status?: OrderStatus;
  search: string;
  selectedOrderId?: string;
  loading: boolean;
  error?: string;
  lastUpdated?: string;
};

const state: OperationsState = { search: "", loading: false };
const listeners: Array<(next: OperationsState) => void> = [];

export function getState(): OperationsState {
  return { ...state };
}

export function setState(patch: Partial<OperationsState>) {
  Object.assign(state, patch);
  listeners.forEach((listener) => listener(getState()));
}

export function subscribe(listener: (next: OperationsState) => void) {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index >= 0) listeners.splice(index, 1);
  };
}

export function resetState() {
  Object.assign(state, {
    search: "",
    loading: false,
    error: undefined,
    status: undefined,
    selectedOrderId: undefined,
  });
}
