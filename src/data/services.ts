/* What we make. Each item's name is what people call it. */
export interface Item {
  name: string;
  /** Small print: who it's for, or how it's done. */
  note?: string;
}

export interface Group {
  /** Also its address on the page: /services#knitting */
  id: string;
  title: string;
  /** On its button: "WhatsApp us about knitting". */
  about: string;
  /** In its message: "I'd like a quote for knitwear". */
  quote: string;
  /** What the first message asks for, so a price can be given. */
  details: string[];
  items: Item[];
}

export const groups: Group[] = [
  {
    id: "knitting",
    title: "Knitting",
    about: "knitting",
    quote: "knitwear",
    details: ["Quantity", "Colours"],
    items: [
      { name: "School sweaters" },
      { name: "Design sweaters" },
      { name: "Marvins", note: "Knitted hats, also called beanies" },
      { name: "Leg warmers" },
      { name: "Knitted skirts and dresses" },
    ],
  },
  {
    id: "tailoring",
    title: "Tailoring",
    about: "tailoring",
    quote: "tailoring",
    details: ["Quantity", "Colours"],
    items: [
      {
        name: "Staff uniforms",
        note: "For hotels, clinics, cleaning and security teams",
      },
      { name: "Dust coats" },
      { name: "Overalls" },
      { name: "Raincoats" },
      { name: "Shirts" },
      { name: "Skirts" },
      { name: "Trousers" },
    ],
  },
  {
    id: "printing",
    title: "Printing and embroidery",
    about: "printing",
    quote: "printing or embroidery",
    details: ["Quantity"],
    items: [
      {
        name: "Branded T-shirts and polos",
        note: "DTF print or embroidery",
      },
      { name: "Embroidered logos", note: "On uniforms and workwear" },
      {
        name: "Branded flasks and notebooks",
        note: "UV print",
      },
    ],
  },
  {
    id: "banners",
    title: "Banners and stickers",
    about: "banners",
    quote: "a banner or stickers",
    details: ["Size", "Quantity"],
    items: [{ name: "Banners" }, { name: "Stickers" }, { name: "Window graphics" }],
  },
];
