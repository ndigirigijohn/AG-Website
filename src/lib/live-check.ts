/* What still stops the site going live: unconfirmed details, and samples where photos must be real. */
import { business } from "../data/business.ts";
import { mustBeReal, photos } from "../data/photos.ts";

export function liveProblems(): string[] {
  const details = Object.entries(business)
    .filter(([, detail]) => !detail.confirmed)
    .map(([key]) => `${key} isn't confirmed (src/data/business.ts)`);
  const samples = mustBeReal
    .filter((code) => photos[code]?.status !== "real")
    .map((code) => `photo ${code} isn't a real photo yet (src/data/photos.ts)`);
  return [...details, ...samples];
}
