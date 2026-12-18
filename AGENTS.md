# Apple Graphics website

The public website for Apple Graphics: five fast pages with call and WhatsApp buttons.

What each page does, how it looks and its key wording are in [docs/plan.md](docs/plan.md), and progress is in [docs/tracker.md](docs/tracker.md). Read the parts your task touches.

## Stack

- **Astro 7** building static pages. No client-side JavaScript unless a page truly needs it. The only script closes the phone menu when someone leaves the page.
- **Tailwind CSS 4,** with its own copy of AG Hub's design settings and larger type (theme variables, no raw values).
- **Images** through Astro's image pipeline: resized and compressed at build time.
- **TypeScript 6** with `astro check` for typechecking (`astro check` doesn't support TypeScript 7 yet; move up when it does), **Biome** for lint and format, **pnpm 12**.
- **Stylesheets are never inlined** (`build.inlineStylesheets: 'never'`), so the strict Content Security Policy holds.
- **Packaging:** a small Docker image holding the built pages and Caddy to serve them. It runs alongside AG Hub on the same setup.
- **CI** on GitHub Actions: typecheck, lint and build on every push. A merge to `main` deploys to staging, and a version tag deploys to live after a manual approval.

## Working in the repo

Needs Node.js 26 (see `.node-version`) and pnpm 12 (pinned in `package.json`).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm check        # typecheck, lint and build: what CI runs
pnpm format       # fixes formatting
pnpm build        # a preview build in dist/, with "noindex" on every page
pnpm preview      # serves dist/ with the real security rules
SITE_URL=https://… pnpm build:live   # the only build search engines may list
```

`build:live` stops, and lists why, while a business detail is unconfirmed, a must-have photo isn't real or `SITE_URL` isn't set.

**Layout:**

- `src/data`: one place each for the business details (`business.ts`), page addresses and titles (`pages.ts`), what we make (`services.ts`), the WhatsApp messages (`messages.ts`) and the photo list (`photos.ts`). Pages read these, and never repeat a number, an address or a message.
- `src/layouts/Page.astro`: the frame of every page, with its title, link preview and business facts for search.
- `src/components`: the header and menu, the red panel (`Closing.astro`), the Call and WhatsApp pair (`Contact.astro`), the phone's contact bar, the opening of an inner page, the yarn and the logo. `logo-paths.ts` is the logo's drawing.
- `src/components/home`: Home's sections, each with its own length of the red thread.
- `src/styles/thread.css`: how the thread is drawn on scroll, and the rules for joining its pieces. Read it before moving or adding one. `src/lib/thread.ts` works out the loops and stitches.
- `src/styles/theme.css`: every colour, type size and timing. `global.css`: fonts, buttons, links and photo boxes.
- `src/lib/live-check.ts`: what stops a live build.
- `src/assets/photos`: photos, named as in docs/plan.md, section 6. `components/home/Photo.astro` shows one by its code, in the right size for the screen.
- `deploy/headers.json`: the security rules every host must send.

A component that takes a `class` from a page also has to pass on the rest of its props (`{...rest}`), or the page's styles don't reach it.

**Hosting:** the output is plain files, and any static host will do. It must send `deploy/headers.json`, serve `/services` from `services.html`, show `404.html` for missing pages, and give the build `SITE_URL`. `vercel.json` does this for previews only, with a copy of the same rules: change both together, and delete it (and the Vercel line in `astro.config.ts`) when the site moves to its real host.

## Rules

- Work only inside this repo. Don't read or change anything outside it.
- Do only what the task asks. Touch the smallest set of files needed. If the task is unclear or bigger than described, stop and say so.
- Prefer the simplest thing that works. Don't add dependencies or change the structure unless the task says so.
- Keep pages fast and light: small images, little JavaScript.
- Keep the Content Security Policy strict: no third-party scripts, and no inline scripts unless the policy explicitly allows them. Link to WhatsApp and maps rather than embedding them.
- User-facing text is plain British English, warm and direct. It should sound like a person at the counter, not an advert (docs/plan.md, section 3). It never mentions the tools used to build it.
- Never put secrets, keys or customer data in code, commits or logs. Use `.env` files, which are ignored.
- Don't commit or push unless the task says so. Commit messages carry no tool attribution (no co-author lines or "generated with" footers).
- Finish with a short report: what changed, which files, how you checked it, and anything left open.
