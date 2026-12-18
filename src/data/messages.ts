/*
  The WhatsApp messages (docs/plan.md, section 5). Short, so people send them as they are.
  Every one says it came from the website, which is how we count them.
*/
import { business } from "./business.ts";

const whatsapp = (...lines: string[]) =>
  `https://wa.me/${business.whatsapp.value}?text=${encodeURIComponent(lines.join("\n"))}`;

/** The opening, the contact bar, the red panel, and individuals. */
export const askGeneral = whatsapp("Hi, I saw your website. I'd like a quote.", "I need: ");

/** Who we make for, on Home. */
export const askForCompany = whatsapp(
  "Hi, I saw your website. I'd like a quote for our company.",
  "We need: ",
);
export const askForSchool = whatsapp(
  "Hi, I saw your website. I'd like a quote for our school.",
  "We need: ",
);

/** Contact. */
export const askQuestion = whatsapp("Hi, I saw your website and I have a question.");

/** A section of Services, with the details it needs for a price. */
export const askForGroup = (quote: string, details: string[]) =>
  whatsapp(
    `Hi, I saw your website. I'd like a quote for ${quote}.`,
    ...["Item", ...details].map((detail) => `${detail}: `),
  );
