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
  /** Where the site says the business is: titles, previews and the opening of Home. */
  town: { value: "Nairobi", confirmed: false },
  /** Where the workshop is, for anyone coming to it, and for maps. */
  workshop: { value: { town: "Ruiru", landmark: "near OJ" }, confirmed: false },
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
/** In a sentence: "in Ruiru, just outside Nairobi". */
export const place = `${workshop.town}, just outside ${town}`;
/** On its own, for someone on the way: "Ruiru, near OJ". */
export const directions = `${workshop.town}, ${workshop.landmark}`;
export const hours = business.hours.value;

/** One sentence that says who, what and where. It's in the footer of every page. */
export const summary = `${name} is a uniform and printing workshop in ${place}. We knit, sew, embroider and print everything ourselves.`;

/** The way people in Kenya read and dial a number: 0721 767 044. */
export const phoneText = `0${business.phone.value.slice(3)}`.replace(
  /^(\d{4})(\d{3})(\d{3})$/,
  "$1 $2 $3",
);
export const phoneLink = `tel:+${business.phone.value}`;
