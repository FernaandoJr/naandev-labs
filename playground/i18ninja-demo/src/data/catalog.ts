export type MenuItem = {
  id: string;
  nameKey: string;
  detailKey: string;
  categoryKey: string;
  price: number;
  emoji: string;
  popular?: boolean;
};

export type RecentOrder = {
  id: string;
  date: string;
  status: "ready" | "preparing" | "delivered" | "cancelled";
  total: number;
  items: number;
};

export const menu: MenuItem[] = [
  {
    id: "cappuccino",
    nameKey: "menu.cappuccino",
    detailKey: "menu.cappuccinoDetail",
    categoryKey: "menu.drinks",
    price: 4.5,
    emoji: "☕",
    popular: true,
  },
  {
    id: "blueberry-muffin",
    nameKey: "menu.blueberryMuffin",
    detailKey: "menu.blueberryMuffinDetail",
    categoryKey: "menu.bakery",
    price: 3.25,
    emoji: "🧁",
    popular: true,
  },
  {
    id: "iced-matcha",
    nameKey: "menu.icedMatcha",
    detailKey: "menu.icedMatchaDetail",
    categoryKey: "menu.drinks",
    price: 5.75,
    emoji: "🍵",
    popular: true,
  },
  {
    id: "cardamom-roll",
    nameKey: "menu.cardamomRoll",
    detailKey: "menu.cardamomRollDetail",
    categoryKey: "menu.bakery",
    price: 4.1,
    emoji: "🥐",
  },
  {
    id: "citrus-cake",
    nameKey: "menu.citrusCake",
    detailKey: "menu.citrusCakeDetail",
    categoryKey: "menu.bakery",
    price: 5.25,
    emoji: "🍰",
  },
  {
    id: "cold-brew",
    nameKey: "menu.coldBrew",
    detailKey: "menu.coldBrewDetail",
    categoryKey: "menu.drinks",
    price: 4.95,
    emoji: "🧊",
  },
];

export const recentOrders: RecentOrder[] = [
  {
    id: "#1048",
    date: "2026-11-28T09:30:00",
    status: "ready",
    total: 9.75,
    items: 2,
  },
  {
    id: "#1047",
    date: "2026-11-27T14:05:00",
    status: "preparing",
    total: 12.5,
    items: 3,
  },
  {
    id: "#1042",
    date: "2026-11-22T11:20:00",
    status: "delivered",
    total: 21.2,
    items: 4,
  },
];

export const supportTickets = [
  {
    id: "SUP-204",
    subject: "Order arrived late",
    priority: "High",
    status: "Open",
    customer: "Alex Morgan",
  },
  {
    id: "SUP-203",
    subject: "Question about oat milk",
    priority: "Normal",
    status: "Waiting",
    customer: "Joana Silva",
  },
  {
    id: "SUP-201",
    subject: "Receipt needs company name",
    priority: "Low",
    status: "Resolved",
    customer: "Sam Lee",
  },
];
