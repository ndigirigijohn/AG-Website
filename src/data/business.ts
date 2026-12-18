/*
  Everything about the business, in one place. `confirmed` means the owners have
  checked it: a live build stops while anything here is unconfirmed (lib/live-check.ts).
*/
interface Detail<T> {
  value: T;
  confirmed: boolean;
}

export const business = {
  name: { value: "Apple Graphics", confirmed: false },
  /** The rest of the name, as on the logo. */
  tagline: { value: "Knitters & Printers", confirmed: false },
  /** With the country code, digits only: calls, WhatsApp and the data Google reads. */
  phone: { value: "254721767044", confirmed: false },
  whatsapp: { value: "254721767044", confirmed: false },
  /** Where the business is. */
  town: { value: "Nairobi", confirmed: false },
  /** Where the workshop is, for anyone coming to it, and for maps. */
  workshop: { value: { town: "Ruiru", area: "OJ" }, confirmed: false },
  /** Opens the workshop in Google Maps. A search for the area for now: the real pin replaces it. */
  map: {
    value: "https://www.google.com/maps/search/?api=1&query=OJ%2C%20Ruiru%2C%20Kenya",
    confirmed: false,
  },
  hours: {
    value: {
      text: "Monday to Saturday, 8am to 6pm",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
    confirmed: false,
  },
} satisfies Record<string, Detail<unknown>>;

export const name = business.name.value;
export const tagline = business.tagline.value;
export const town = business.town.value;
export const workshop = business.workshop.value;
/** For someone on the way: "Ruiru, OJ". */
export const directions = `${workshop.town}, ${workshop.area}`;
/** In a sentence: "in Nairobi, with a workshop in Ruiru, OJ". */
export const place = `${town}, with a workshop in ${directions}`;
export const mapLink = business.map.value;
export const hours = business.hours.value;

/** One sentence that says who, what and where. It's in the footer of every page. */
export const summary = `${name} is a uniform and printing business in ${place}. We knit, sew, embroider and print.`;

/** The way people in Kenya read and dial a number: 0721 767 044. */
export const phoneText = `0${business.phone.value.slice(3)}`.replace(
  /^(\d{4})(\d{3})(\d{3})$/,
  "$1 $2 $3",
);
export const phoneLink = `tel:+${business.phone.value}`;
