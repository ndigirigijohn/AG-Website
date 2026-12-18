# Apple Graphics website: tracker

Where the website stands, one session per step. What each part should be is in [plan.md](plan.md); this file only tracks the work.

**Each session:** read this file and the plan sections it names, do that session's work, check it on a phone and a computer, then tick it off with the date. Anything left over is written under its row, not carried in someone's head. If wording or layout changes along the way, update the plan.

## Build sessions

| | Session | What's in it | Done when | Date |
|---|---|---|---|---|
| [ ] | **1. Set up**<br>(plan 3, 7) | **The site:** Astro, AG Hub's design settings with larger type, self-hosted fonts, the checks and the content security rules.<br>**The shared frame:** header, menu, footer and red panel in simple form, for all five pages and the not-found page.<br>**One place each** for business details (confirmed or not), photos (sample or real) and messages, and the live check that reads them.<br>**Security rules** sent by the preview address exactly as they will be live, so anything they block shows early. Small images are never turned into inline data.<br>**Search foundations:** see below. | Every page opens with its own title and link preview; a preview address works on a phone and is hidden from Google; a live build refuses unconfirmed details<br>**Built and checked 18 Dec 2026** at phone, tablet and computer sizes. Looked at on a real phone, and fine. **Left:** send the link in WhatsApp, to see its preview. | |
| [x] | **2. Prove the thread**<br>(plan 2, 3) | A rough Home with plain blocks and the thread through all eight sections: yarn, loops, seam, embroidery, apple. The finished version for reduced motion and browsers that can't draw it on scroll. The contact bar, and the thread turning white on the red panel. | It feels right and scrolls smoothly on a real phone, and it's approved. If not, simplify it here, before anything is built on it.<br>**Built and checked 18 Dec 2026** from 360 to 2560 wide, part-way through the scroll and finished, in Chrome, Firefox and Safari's engine. Steady at 60 frames a second with the processor slowed 10 times. Tried on a real phone and approved. **For session 3:** whether the badge photo (H1) goes in section 4. **For session 4:** the contact bar on the other pages. | 18 Dec 2026 |
| [x] | **3.0 Sample photos for Home**<br>(plan 6) | Home's eleven sample photos, one at a time: H1 first, because it sets the light and colour for the rest, then K1, S1, P1, O1 to O4 and W1 to W3. Each is checked at the sizes and crops Home uses on a phone and a computer, then saved under its code and listed in `photos.ts` as a sample, with its description. | All eleven are in, look like one shoot and survive both crops<br>**For session 3:** P1 is 1344px wide and runs the full width, so check how sharp it looks on a large screen. On S1, keep the needle in view and trim from the right, where the hand leaves the frame. | 18 Dec 2026 |
| [x] | **3. Finish Home**<br>(plan 3 to 6) | The full layout for phone and computer, type, wording, the sample photos from 3.0 in several sizes, and Home's messages. A first page-weight check, because all the photos have to fit in 1 MB. Every line read aloud. | Home is at final quality, with only the photos and unconfirmed details still to swap<br>**Done 18 Dec 2026.** The embroidery photo (H1) is in section 4, with the thread running out of it. Checked from 360 to 2560 wide, and in Chrome, Firefox and Safari's engine. With every photo loaded, Home is 775 KB on a phone, and 250 KB before scrolling. Steady at 60 frames a second with the processor slowed 10 times. **For session 4:** the photo component (`home/Photo.astro`) is ready for the other pages. **For session 5:** the link preview is still a drawing, not a photo. Try H1 there. **For session 6:** if H1 is replaced, measure again where its thread leaves the photo. | 18 Dec 2026 |
| [ ] | **4.0 Sample photos for Services**<br>(plan 4, 6) | The 8 swatches, two per group: V1 and V3, V18 and V6, V13 and V12, V15 and V16. Several at a time. Our work and About get no samples: those pages go live with real photos only, so plain blocks hold their places until then. | All 8 are in, look like one set and stay clear at swatch size | |
| [ ] | **4. The other four pages**<br>(plan 4 to 6) | **Services:** the swatch book, the other items by name, jump links, one link and message per group.<br>**Our work:** the gallery by group, and captions.<br>**About:** the story and the machines.<br>**Contact:** call, WhatsApp, map link, hours, the corrected catalogue.<br>**Not found.**<br>The sample photos from 4.0 on Services. | All the wording is in, and every button opens the right message on Android and iPhone | |
| [ ] | **5. Quality pass**<br>(plan 7) | Speed, accessibility, search, link previews in a real WhatsApp chat, different phones and browsers, spelling, and one read-through of all the wording against plan section 3. One code review. | Every line of the quality bar is met or has a note saying why not | |

## From first review to launch

| | Step | Done when | Date |
|---|---|---|---|
| [ ] | **First review** | The owners have seen the complete site, knowing which photos are samples | |
| [ ] | **6. Real photos and details** | Photos replaced as in plan section 6 (at least the 14 must-haves), every detail confirmed, the first review's changes made, speed checked again with the real photos | |
| [ ] | **Second review** | The owners approve the wording and photos | |
| [ ] | **7. Launch** | Packaged and live on the final address with AG Hub, open to Google, sitemap sent to Search Console, linked from the Google Business Profile, every button tried once on the live site | |

## Search, by session

Search is built in from the first session, because titles, headings and addresses are hard to bolt on later.

| When | What |
|---|---|
| **Session 1** | A short look at what people in Kenya search for (such as "school sweaters", "branded T-shirts", "banner printing"), to settle titles, headings and page addresses. Then the foundations: a title and description per page, one main heading each, link previews, sitemap, the business details in a form Google reads, and previews hidden from Google. |
| **Sessions 3 and 4** | Plain words people search for in headings and text, where they read naturally. Every photo named and described. Links between pages that say where they go. |
| **Session 5** | Check every page's search result and link preview. |
| **Launch** | Open the site to Google, register with Search Console and send the sitemap. Do the same with Bing Webmaster Tools, because ChatGPT's search is reported to draw on Bing. |
| **After launch** | One look at Search Console after about a month, to see what people search for. Ask ChatGPT and Gemini for a uniform maker in the town, and see whether the site comes up. |

The Google Business Profile is set up by the owners. For local searches it can matter as much as the site, and Google has to verify it, so it's worth starting before launch. Reviews there, and the same name, number and town on every listing, also help AI assistants recommend the business.

## Waiting on

| Detail | For now | Needed by |
|---|---|---|
| Phone and WhatsApp number | +254 721 767044 (from the catalogue) | Session 6 |
| Location | In Nairobi, with a workshop in Ruiru, OJ. The Google Maps link searches for the area. The exact building and a map pin are still needed. | Session 6 |
| Opening hours | Monday to Saturday, 8am to 6pm | Session 6 |
| How we started | Sample text | Session 6 |
| Customers we may name | Section left out | Any time |
| Real photos, the 14 must-haves first | Sample photos | Session 6 |
| Name and logo | The current ones | Launch |
| Domain and host | A preview address | Launch |
