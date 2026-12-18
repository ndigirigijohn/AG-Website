/*
  Every photo on the site, by its code in docs/plan.md, section 6. Files are in
  src/assets/photos and start with the code: h1-embroidered-school-sweater.jpg.
  A sample holds the layout until the real photo is taken.
*/
export interface Photo {
  status: "sample" | "real";
  /** What's in the photo, for people who can't see it and for search. */
  alt: string;
}

export const photos: Record<string, Photo> = {
  H1: {
    status: "sample",
    alt: "A crest being embroidered in red thread on a navy school sweater, under the machine's needle",
  },
  K1: {
    status: "sample",
    alt: "Navy sweater fabric coming off a knitting machine, with a cone of red yarn on the table behind",
  },
  S1: {
    status: "sample",
    alt: "A tailor's hand guiding navy cotton under the sewing machine needle, a straight red seam behind it",
  },
  P1: {
    status: "sample",
    alt: "A wide red and off-white banner coming off a large-format printer, a worker checking its edge",
  },
  O1: {
    status: "sample",
    alt: "Navy, white and khaki cloth samples on a cutting table, with a tape measure, tailor's chalk and a phone",
  },
  O2: {
    status: "sample",
    alt: "A hand holding a phone that shows a drawing of a navy dust coat with a small red crest on the pocket",
  },
  O3: {
    status: "sample",
    alt: "A tailor sewing a navy dust coat, with a small red crest on its chest pocket",
  },
  O4: {
    status: "sample",
    alt: "A stack of finished navy dust coats, the top one showing a small red crest on its pocket",
  },
  W1: {
    status: "sample",
    alt: "A finished navy V-neck school sweater with red stripes at the neck and cuffs and a small red crest",
  },
  W2: {
    status: "sample",
    alt: "A finished white dust coat with a small red crest on the pocket, hanging on a workshop door",
  },
  W3: {
    status: "sample",
    alt: "A printed banner with bold red and off-white curves, tied to a metal fence on a street",
  },
};

/** Our work, About and Contact go live with real photos only. */
export const mustBeReal = [
  ...["W1", "W2", "W3", "W4", "W5", "W6"],
  ...["A1", "A2", "A3", "A4", "A5", "A6", "A7"],
  "C1",
];
