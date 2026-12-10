export type Shipment = {
  id: string;
  orderId: string;
  carrier: "fastship" | "postal";
  tracking: string;
  status: "created" | "in_transit" | "delivered";
  items: string[];
};

const shipments: Shipment[] = [];

async function callCarrier() {
  await new Promise((resolve) => setTimeout(resolve, 12));
}

export async function createShipment(
  orderId: string,
  items: string[],
  priority?: "normal" | "rush",
) {
  await callCarrier();
  const shipment: Shipment = {
    id: `ship-${orderId}-${shipments.length + 1}`,
    orderId,
    carrier: priority === "rush" ? "fastship" : "postal",
    tracking: `TRK-${Date.now()}`,
    status: "created",
    items,
  };
  shipments.push(shipment);
  return shipment;
}

export async function markInTransit(shipmentId: string) {
  await callCarrier();
  const shipment = shipments.find((item) => item.id === shipmentId);
  if (!shipment) throw new Error("Shipment not found");
  shipment.status = "in_transit";
  return shipment;
}

export function getShipments(orderId?: string) {
  return orderId
    ? shipments.filter((item) => item.orderId === orderId)
    : [...shipments];
}
