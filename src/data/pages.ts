/*
  Every page's address and what search engines and link previews say about it.
  Titles start with what people search for. Previews start with the name, because
  in a WhatsApp chat people want to know who it is.
*/
import { name, phoneText, town } from "./business.ts";

export interface Page {
  path: string;
  /** In the menu, header and footer. */
  label: string;
  title: string;
  previewTitle: string;
  description: string;
}

export const pages = {
  home: {
    path: "/",
    label: "Home",
    title: `Uniforms, embroidery and printing in ${town} | ${name}`,
    previewTitle: `${name}: uniforms, embroidery and printing in ${town}`,
    description: `We knit, sew, embroider and print in our own workshop in ${town}: school sweaters, staff uniforms, branded T-shirts, banners and stickers. One piece or bulk.`,
  },
  services: {
    path: "/services",
    label: "Services",
    title: `School sweaters, workwear, T-shirts, banners | ${name}`,
    previewTitle: `${name}: what we make`,
    description: `School sweaters, staff uniforms, dust coats, overalls, branded T-shirts, embroidery, banners and stickers, all made in our workshop in ${town}. Ask for a price.`,
  },
  work: {
    path: "/our-work",
    label: "Our work",
    title: `Our work: uniforms, branding, banners | ${name}`,
    previewTitle: `${name}: our work`,
    description: `School sweaters, workwear, branded clothes and banners made by ${name} in ${town}.`,
  },
  about: {
    path: "/about",
    label: "About",
    title: `Our workshop and machines in ${town} | ${name}`,
    previewTitle: `${name}: our workshop`,
    description: `Knitting, sewing, embroidery and printing machines under one roof in ${town}. We do all the work ourselves, so you deal with one team.`,
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: `Contact ${name}, ${town}: call or WhatsApp`,
    previewTitle: `Contact ${name}`,
    description: `Call or WhatsApp ${name} in ${town} on ${phoneText} for uniforms, embroidery and printing.`,
  },
} satisfies Record<string, Page>;

export const pageList: Page[] = Object.values(pages);
