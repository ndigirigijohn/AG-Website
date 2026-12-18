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

export const photos: Record<string, Photo> = {};

/** Our work, About and Contact go live with real photos only. */
export const mustBeReal = [
  ...["W1", "W2", "W3", "W4", "W5", "W6"],
  ...["A1", "A2", "A3", "A4", "A5", "A6", "A7"],
  "C1",
];
