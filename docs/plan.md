# Apple Graphics website: plan

What the website is for, and how it looks and works. Where it stands is in [tracker.md](tracker.md). The stack and the coding rules are in [AGENTS.md](../AGENTS.md).

This document holds the key wording only. The full text lives in the pages themselves.

---

## 1. Goal and audience

**A visitor trusts Apple Graphics enough to call or send a WhatsApp message.** Everything on the site serves one of two things: trust, or getting in touch.

Many customers will simply call and get every answer from a person, so the site doesn't try to answer everything. Anything that could confuse someone or slow them down is left out.

| Who | What they usually need | What they want to see |
|---|---|---|
| **Companies** (first) | Workwear, branded clothing and banners, often in bulk, all year | Real work, a clear process, a quick answer |
| **Schools** | Sweaters and uniforms, around term dates | Quality up close, the right colours |
| **Individuals** | One or a few pieces | That small orders are welcome |

**What sets Apple Graphics apart:** knitting, tailoring and printing, all done in house, for small orders and bulk.

**How people arrive:** mostly on a phone, often from a link shared on WhatsApp, later from Google. The link preview is therefore the first impression, and any page may be the first one seen.

**How we know it works:** every WhatsApp message says it came from the website, so those can be counted. Calls can't be, unless we ask callers how they found us. Google Search Console shows what people searched for. There are no tracking scripts.

## 2. The idea: one thread

**From yarn to finished product, under one roof,** told by a single red thread that draws itself as you scroll. It starts as loose yarn, becomes knitted loops, then a sewn seam, then an embroidered badge, and ends by drawing the apple beside the last buttons. It turns white where it enters the red panel, so it still shows.

**From the current brand, we take:**
- the logo's single drawn line, which becomes the thread
- the catalogue's flowing background lines, as very faint yarn
- its photos cut with a sweeping curve
- its bold Poppins headings
- its full red panel, used once per page

We leave out the orange labels, green boxes, icon lists and crowded grids.

**If the brand changes,** the idea stays. Its parts are kept apart so that little has to be redone:

| Change | What's redone |
|---|---|
| Logo | The logo files, browser icon, link preview image and the thread's last drawing. If the new logo can't be drawn as a line, the thread runs into the button instead. |
| Brand colour | One colour setting, and any photo where the red thread shows |
| Name | One setting for the wording, plus the domain, link previews and Google listing. Best settled before launch. |

For the same reason, the Apple Graphics logo stays out of the main photos.

## 3. Look and feel

**The feel:** you can almost touch the cloth. Calm surfaces, very large type, close-up texture, and one thing moving.

- **Family:** the same design settings as AG Hub: warm off-white, near-black ink, Poppins for headings, Inter for text. The website is bolder: larger type, larger photos, one red panel.
- **Red** is kept for the logo, the thread and the closing panel. Buttons are ink on light surfaces, and white on the red panel. Text on the red panel is white, and passes the contrast standard only narrowly, so it's never small or thin.
- **Texture:** photos carry it. Close-ups fill the width. No drop shadows or decorative shapes to imitate it.
- **Layout:** built like a magazine, not a template.
  - Photos run off one edge, on alternate sides, and some are cut with a sweeping curve.
  - Headings are large enough to be part of the picture.
  - Scale jumps on purpose, from a single stitch to a full banner.
  - No rows of matching cards, icon lists, sliders or stock badges.
- **Space:** one idea per screen on a phone.
- **Motion:** only the thread moves, tied to the scroll. Buttons respond to a press. Nothing fades or flies in.
  - Browsers that can't draw it on scroll, and people who ask for less motion, see it finished.
- **The thread in practice:**
  - **One rule for the motion:** the end of the thread stays about 70% of the way down the screen, just ahead of what's being read. It stops when the scroll stops, and goes back when it goes back. Loops, the badge and the apple take more scroll than their height, so they don't race.
  - **Joins:** each section draws its own length of thread, and the lengths meet at fixed points on the section edges. Sections can then change height, or move, without breaking it.
  - **It never runs behind text** people need to read. It may go behind photos, and shows between them.
  - **Two kinds of piece:** the loops, the stitches and the apple are fixed shapes, drawn along their length. The plain lines between them stretch, and are uncovered from the top down.
  - **The apple** is the logo's own shape, uncovered along its lines, so the finished one is exactly the logo.
  - **The badge** is the crest in the photos, so one customer's order runs through the page: stitched by the thread, then on the dust coats and the sweater. It isn't the Apple Graphics logo.
  - **The embroidery photo (H1) joins the thread:** the red thread in the photo leaves its bottom edge, and the page's thread carries on from that point. A new photo needs the point measured again (`Printing.astro`).
  - **Sections 5 to 7 are calm** on purpose, so the apple stands out.

### Wording

"We" is Apple Graphics speaking. **It should sound like someone at the counter, not like an advert.**

**The test:** read it aloud. If you wouldn't say it to a customer on the phone, rewrite it.

- Name the thing: "school sweaters", not "apparel solutions".
- Plain headings: "Knitting", "Our workshop", "Contact". One good line for the whole site is enough, and Home's opening has it.
- Give a fact or say nothing: "Stitches four pieces at a time", not "precision you can trust".
- Leave out:
  - one-word sentences used for drama
  - "not just this, but that"
  - neat groups of three, where two or four is the truth
  - clever endings that sum up what was just said
  - words like *seamless, elevate, crafted, passion, quality you can trust, look no further*
- No long dashes or exclamation marks.
- No claims we can't show: no customer counts, years or awards, unless they're true and confirmed.

## 4. Pages

### On every page

- **Top:** the apple on the left, with "Apple Graphics" in Poppins and "Knitters & Printers" under it; the full logo, in white, is in the red panel. On a computer, the page links and the phone number, kept in view while scrolling, with a short length of red thread under the current page. On a phone, a Menu button that opens the five pages in large type.
- **Contact bar (phone):** a slim bar with **Call** and **WhatsApp**, the same size, within reach of the thumb. It appears after the page's opening and leaves when the red panel arrives, so the same buttons never show twice. It's on every page except Contact. It stays inside the part of the page between the two, which needs no script.
- **Red panel:** closes the page with one question, the two buttons and the thread's last drawing.
  - On a phone the apple is above the question; on a computer it's beside it, running off the edge. Its top edge is the catalogue's sweeping curve.
  - Contact leaves out the question and the buttons, because the page itself is those.
- **Footer:** the full logo, one sentence saying who we are and where, number, location, hours and page links. Part of the red panel.

### Home

**Its job:** say what we do in five seconds, prove it, and start the conversation.

| # | Section | Wording | Phone | Computer |
|---|---|---|---|---|
| 1 | **Opening** | **From yarn to finished product, under one roof.** / We knit, sew, embroider and print in our workshop in [town]: uniforms, branded wear, banners and stickers. Order a few items or in bulk. / *WhatsApp us* · *Call us* | Headline and buttons first, then the yarn. The buttons show without scrolling. | Type on the left across half the screen, the yarn coming down the right |
| 2 | **Knitting** | School sweaters, marvins and leg warmers, in your colours. | The knitting across the full width, then the photo off the left edge, then the words | Photo off the left edge, the knitting and words right |
| 3 | **Tailoring** | Staff uniforms, dust coats, overalls, shirts, skirts and trousers. | Photo off the right edge with a curved cut, stitched along it, then the words | Photo off the right edge with a curved cut, stitched along it, words left |
| 4 | **Printing and embroidery** | We put your logo on clothes, flasks, banners and stickers. | The badge, the words, the embroidery photo off the left edge, then the scale jump: the banner fills the screen | The badge left, words right. Below, the embroidery photo off the left edge and the banner, much larger, off the right |
| 5 | **How ordering works** | 1 Call or WhatsApp us with what you need. 2 We agree the price by call or WhatsApp, and you approve the design. 3 We make it. 4 You collect. | Four photos down the page, joined by the thread | Four photos across, stepped downwards, joined by the thread |
| 6 | **Who we make for** | **Companies:** workwear, branded clothing and banners. / **Schools:** sweaters and uniforms in your colours. / **Individuals:** small orders are welcome. | Three very large lines, each opening its own message | The same, across the full width |
| 7 | **Our work** | *See more of our work* | Three photos, offset left and right | Three photos at different sizes and heights |
| 8 | **Red panel** | **What do you need made?** | The apple draws above the buttons | The apple draws beside them |

Each of sections 2 to 4 links to its part of Services. The thread runs through all of them: loose yarn in 1, loops in 2, a seam in 3, an embroidered badge in 4, a plain line from 5 to 7, the apple in 8.

**Customers we serve** goes between 6 and 7 once there are names we have permission to show. Until then the section isn't there at all.

### Services: "What we make"

**Its job:** let someone find their item, see that we make it, and ask for a price.

- **Opening:** **What we make** / Find what you need, then WhatsApp us or call for a price.
- **Jump links:** Knitting, Tailoring, Printing, Banners. They stay at the top while scrolling.
- **The swatch book:** two photos per group, of what people ask for most. Each is a square with a zigzag-cut edge, like a fabric sample, with its name below, and shows the part that tells you what it is: a collar, a pocket. The group's other items follow as a plain list of names, so nothing we make is missing. Two swatches across on every screen.
- **One link per group:** *WhatsApp us about knitting*, underlined like the links on Home. Black buttons are kept for the main Call and WhatsApp pair. The items themselves aren't links, so nobody leaves the site while they're still looking.

| Group | Items |
|---|---|
| **Knitting** | School sweaters, design sweaters, marvins (also called beanies), leg warmers, knitted skirts and dresses |
| **Tailoring** | **Staff uniforms** (for hotels, clinics, cleaning and security teams), dust coats, overalls, raincoats, shirts, skirts, trousers |
| **Printing and embroidery** | **Branded T-shirts and polos** (DTF print or embroidery), **embroidered logos** (on uniforms and workwear), **branded flasks and notebooks** (UV print) |
| **Banners and stickers** | Banners, stickers, window graphics |

Each group has its own address, such as `/services#knitting`, so a link or a search result can open at the right place. Items are named the way people ask for them. The method is small print.

**Prices:** "The price depends on how many you need, the material and the branding." No prices on the site.

### Our work

**Its job:** proof.

- A staggered gallery of real work, with photos at their natural shapes: one or two across on a phone, three on a computer.
- Sorted under Knitting, Tailoring and Printing, two photos each to start. More can be added any time.
- Each photo has a short, factual caption: "School sweater with embroidered badge".
- Each has *Ask for one like this*, which opens WhatsApp with that photo's own name filled in.
- Six strong photos beat twenty ordinary ones.

### About: "Our workshop"

**Its job:** show there's a real workshop with real people.

- **Opening:** **Our workshop** and a wide photo of the floor.
- **How we started:** a few lines from the owners, in their own words.
- **One team:** "We do all the work ourselves, so you deal with one team."
- **The machines:** a portrait of each, with one plain line.
  - Knitting machine: sweaters, marvins and leg warmers.
  - Sewing machines: dust coats, overalls, shirts and the rest of our tailoring.
  - Embroidery machine: stitches four pieces at a time.
  - DTF printer: full-colour prints for clothes.
  - UV printer: prints on flasks, notebooks and other hard items.
  - Large-format printer: banners, stickers and window graphics.
- The catalogue's mission, vision and values aren't repeated. The page shows them instead.

### Contact

**Its job:** reach us, or find us, in one tap.

- **Opening:** **Contact us** and the phone number, very large; a tap calls it.
- WhatsApp, with a general message.
- Location with a photo of the entrance, so it's easy to spot, and *Open in Google Maps* (a link, not an embedded map). The link is in the footer too, so it's on every page.
- Opening hours.
- *Download our catalogue,* with the file size.

### Page not found

**We can't find that page.** / *Go to Home*

## 5. Calls and messages

**Call and WhatsApp are equal.** Wherever one is offered as a button, the other sits beside it at the same size. Where a link opens WhatsApp for a group or a photo, calling is still one tap away: in the contact bar on a phone, and in the top bar on a computer. Wording never assumes one over the other, and the number is always visible as text on Contact and in the footer. There are no forms.

A WhatsApp button opens with the message started. It's kept to a line or two, so people send it as it is; the details come out in the chat.

| Where | Message |
|---|---|
| **Knitting, Tailoring** | Hi, I saw your website. I'd like a quote for **knitwear**.<br>Item:<br>Quantity:<br>Colours: |
| **Printing and embroidery** | Hi, I saw your website. I'd like a quote for **printing or embroidery**.<br>Item:<br>Quantity: |
| **Banners and stickers** | Hi, I saw your website. I'd like a quote for **a banner or stickers**.<br>Item:<br>Size:<br>Quantity: |
| **Companies** | Hi, I saw your website. I'd like a quote for **our company**.<br>We need: |
| **Schools** | Hi, I saw your website. I'd like a quote for **our school**.<br>We need: |
| **Individuals, the opening, the contact bar and the red panel** | Hi, I saw your website. I'd like a quote.<br>I need: |
| **Our work** | Hi, I saw **the maroon school sweater** on your website. I'd like something similar.<br>Quantity: |
| **Contact** | Hi, I saw your website and I have a question. |

The number, hours, location and business name each live in one place in the code, marked confirmed or not.

## 6. Photos

Photos decide how good this site looks. Sample photos hold the layout while the real ones are taken.

**What goes live:**
- **Our work, About and Contact: real photos only.** These pages say "we made this" and "this is our workshop".
- **Home and Services:** real photos are the aim. Illustrative ones may stay for a time if the owners agree.

Each photo is marked sample or real in one list. A live build stops if a sample is left on Our work, About or Contact, or if any business detail is unconfirmed.

**How to shoot:**
- A good phone is enough. Clean the lens, and don't use the zoom or flash.
- Daylight from a window or door, from the side, so texture shows.
- Get close: fill the frame with the cloth.
- Clear the background. Keep other companies' logos out unless they've agreed.
- Keep the Apple Graphics logo out, except where the photo is about it.
- Hands at work are better than posed faces. Ask before photographing anyone, and no children.
- Take each one upright and sideways.

**Must have for launch (14):** W1–W6, A1–A7 and C1.

**File names** are the code and what's in the photo, such as `h1-embroidered-school-sweater.jpg`. Search engines read them.

| Code | Photo | Used in | Shape |
|---|---|---|---|
| **H1** | Navy sweater under the embroidery needle, a simple crest half stitched in red, the thread trailing out of the bottom of the frame | Home, Printing and embroidery; link preview | 4:5, with space to crop to 16:9 |
| **K1** | Knitted loops very close, with a cone of yarn behind | Home, Knitting | 4:5 |
| **S1** | A seam being sewn on heavy cotton, the needle and a hand | Home, Tailoring | 4:5 |
| **P1** | A wide banner coming off the large-format printer | Home, Printing | 16:9 |
| **O1** | Cloth samples, a tape measure and a phone on the cutting table | Ordering, step 1 | 4:5 |
| **O2** | A phone showing a dust coat mock-up with a crest, held in one hand | Ordering, step 2 | 4:5 |
| **O3** | The dust coat being sewn | Ordering, step 3 | 4:5 |
| **O4** | Finished dust coats, folded, the crest showing on top | Ordering, step 4 | 4:5 |
| **V1, V3** | Knitting swatches: school sweater rib, marvin | Services | 1:1 |
| **V18, V6** | Tailoring swatches, each a telling detail: a staff tunic's contrast collar and piping, a dust coat pocket | Services | 1:1 |
| **V13, V12** | A branded T-shirt, an embroidered logo on a uniform | Services | 1:1 |
| **V15, V16** | Banner corner, stickers | Services | 1:1 |
| **W1–W3** | Finished work, one per group: a knitted sweater, a dust coat, a banner in place | Our work, Home | Mixed |
| **W4–W6** | Finished work, one more per group: a cardigan, an overall, branded polos | Our work | Mixed |
| **A1** | The floor, wide, with people working | About | 16:9 |
| **A2–A7** | The knitting, sewing, embroidery, DTF, UV and large-format machines, each at work | About | 4:5 |
| **C1** | The entrance from the street | Contact | 3:2 |

Home needs eleven: H1, K1, S1, P1, O1–O4 and W1–W3.

## 7. Quality bar

- **Speed, on a mid-range phone on mobile data:** the opening shows in under 2.5 seconds, the first screen loads under 300 KB, and all of Home stays under 1 MB. Photos below the first screen load as they're needed.
- **No JavaScript** unless something can't be done without it. Every page works without it.
- **Accessible:** readable contrast, tap targets of at least 48px, every photo described, everything reachable by keyboard, and reduced motion respected.
- **Works on** current Android and iPhone browsers and on computers, from 360px wide.
- **Search:** built in from the first session: a clear title and description per page, plain words people search for, a sitemap, the business details in a form Google reads, and Search Console. The owners set up the Google Business Profile and link it here. What happens when is in [tracker.md](tracker.md).
- **AI assistants:** many people now ask ChatGPT or Gemini instead of searching. What helps there is the same plain groundwork: every fact as text in the page, one clear sentence saying who, what and where, each service under its own heading, the same name, number and town everywhere online, and nothing that keeps their readers out. No separate file for them (`llms.txt`): Google says it isn't needed.
- **Link previews:** every page has a title, one line and a photo that look right in a WhatsApp chat.
- **Previews stay out of Google** until launch.

Addresses and titles, settled in the first session. Titles start with what people search for, such as "uniforms in Nairobi" or "T-shirt printing", because hardly anyone searches for the name yet. Link previews start with the name instead, because in a chat people want to know who it is. The text lives in `src/data/pages.ts`.

| Page | Address | Title |
|---|---|---|
| Home | `/` | Uniforms, embroidery and printing in [town] \| Apple Graphics |
| Services | `/services` | School sweaters, workwear, T-shirts, banners \| Apple Graphics |
| Our work | `/our-work` | Our work: uniforms, branding, banners \| Apple Graphics |
| About | `/about` | Our workshop and machines in Ruiru, [town] \| Apple Graphics |
| Contact | `/contact` | Contact Apple Graphics, [town]: call or WhatsApp |

## 8. Open points and limits

The sessions, progress and placeholders are in [tracker.md](tracker.md).

**Left off the site for now,** because they'd raise questions better answered on a call: how to pay, deposits, delivery, turnaround times, tax invoices, signs, and flame-resistant or other protective wear. Any of them can be added later if the owners want it.

**The catalogue:** correct "name resistance" to "flame resistance" in the Industrial Uniform section, to match its products page. The download is part of the site from the start, as one file that's easy to replace. If the owners say the flame-resistant claim is wrong, a corrected file takes its place. Use the compressed copy (under 3 MB) for the download. Its cover says 2026.

**Not included** (quoted separately): an online shop or payments, customer logins or order tracking, a price calculator, an editing panel, a blog, other languages, links to AG Hub.

## 9. Decisions

| Date | Decision | Why |
|---|---|---|
| 2026-12-18 | Companies first, then schools, then individuals | Companies place most bulk orders and buy all year |
| 2026-12-18 | One red thread as the site's idea | It tells the in-house story, and grows out of the existing logo |
| 2026-12-18 | The opening photo shows a customer-style crest, not the apple | "Your logo" is the point, and a logo change then doesn't touch the photo |
| 2026-12-18 | Large print has its own part of Services, and the Printing section on Home shows a banner | Banners and stickers are part of the offer, and need different details in a quote |
| 2026-12-18 | Call and WhatsApp get equal weight, with short messages and no forms | Many customers prefer to call and get every answer from a person |
| 2026-12-18 | Leave out anything that could confuse or slow people down (section 8) | The site's job is to start the conversation, not replace it |
| 2026-12-18 | Plain headings and wording a person would say aloud (section 3) | Slogans make a real workshop sound like any other website |
| 2026-12-18 | Real photos only on Our work, About and Contact | Those pages are claims about real work and a real place |
| 2026-12-18 | The header shows the apple with the whole name, "Apple Graphics, Knitters & Printers", in our own type | The logo's lettering can't be read at that size, and "Apple Graphics" alone leaves out the knitting. A new name or logo is then one change |
| 2026-12-18 | Staff uniforms lead Tailoring | They're popular, and companies are the first audience |
| 2026-12-18 | Services stays one page, with a heading and an address per group | Every service is covered. A page of its own for each would rank better in search, and can be added later, quoted separately |
| 2026-12-18 | The site can move to any host | The preview host is temporary; the security rules are in one file and the rest is plain files |
| 2026-12-18 | The business is "in Nairobi, with a workshop in Ruiru, OJ" | Companies further away think of Nairobi and its outskirts as Nairobi; someone walking in needs the exact place. Contact and the footer name the workshop on its own |
| 2026-12-18 | Home's headline ends in "finished product", not "your logo" or "finished uniform" | They make far more than uniforms, and not everything carries a logo |
| 2026-12-18 | No photo in Home's opening: the yarn stays | It's much of what makes the opening work, and the thread starts from it. H1 is in section 4 instead |
| 2026-12-18 | Section 4 on Home is called "Printing and embroidery" | The thread embroiders there, and Services uses the same name |
| 2026-12-18 | On Home, the embroidery photo sits beside the banner, instead of the banner running the full width | Embroidery is half of that section and had no photo. The thread runs out of the photo into the page, the whole printer shows, and the banner stays sharp on large screens |
| 2026-12-18 | The stitched badge is the crest in the photos | The same crest then runs from the thread to the finished coats and sweater |
| 2026-12-18 | Services has 8 photos, two per group, and lists its other items by name | Quicker to look through, and far fewer real photos to take. More can be added any time |
| 2026-12-18 | On Services, one WhatsApp link per group instead of a link on every item | Tapping an item took people out of the site while they were still looking |
| 2026-12-18 | Payment methods stay off the site | People here expect M-Pesa, so saying it tells them nothing. The paybill number comes from the owners with the agreed price |
| 2026-12-18 | No analytics scripts | The messages show what came from the website, and pages stay light |
