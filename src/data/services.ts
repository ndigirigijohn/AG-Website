/* What we make. Each item's name is what people call it; `ask` is how it reads in a message. */
export interface Item {
  name: string;
  ask: string;
  /** Small print: who it's for, or how it's done. */
  note?: string;
}

export interface Group {
  /** Also its address on the page: /services#knitting */
  id: string;
  title: string;
  /** What the first message asks for, so a price can be given. */
  details: string[];
  items: Item[];
}

export const groups: Group[] = [
  {
    id: "knitting",
    title: "Knitting",
    details: ["Quantity", "Colours"],
    items: [
      { name: "School sweaters", ask: "school sweaters" },
      { name: "Design sweaters", ask: "design sweaters" },
      { name: "Marvins", ask: "marvins", note: "Knitted hats, also called beanies" },
      { name: "Leg warmers", ask: "leg warmers" },
      { name: "Knitted skirts and dresses", ask: "knitted skirts and dresses" },
    ],
  },
  {
    id: "tailoring",
    title: "Tailoring",
    details: ["Quantity", "Colours"],
    items: [
      {
        name: "Staff uniforms",
        ask: "staff uniforms",
        note: "For hotels, clinics, cleaning and security teams",
      },
      { name: "Dust coats", ask: "dust coats" },
      { name: "Overalls", ask: "overalls" },
      { name: "Raincoats", ask: "raincoats" },
      { name: "Shirts", ask: "shirts" },
      { name: "Skirts", ask: "skirts" },
      { name: "Trousers", ask: "trousers" },
    ],
  },
  {
    id: "printing",
    title: "Printing and embroidery",
    details: ["Quantity"],
    items: [
      {
        name: "Branded T-shirts and polos",
        ask: "branded T-shirts and polos",
        note: "DTF print or embroidery",
      },
      { name: "Embroidered logos", ask: "embroidered logos", note: "On uniforms and workwear" },
      {
        name: "Branded flasks and notebooks",
        ask: "branded flasks and notebooks",
        note: "UV print",
      },
    ],
  },
  {
    id: "banners",
    title: "Banners and stickers",
    details: ["Size", "Quantity"],
    items: [
      { name: "Banners", ask: "a banner" },
      { name: "Stickers", ask: "stickers" },
      { name: "Window graphics", ask: "window graphics" },
    ],
  },
];
