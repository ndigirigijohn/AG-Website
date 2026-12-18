# Apple Graphics website

The public website for Apple Graphics: five fast pages with call and WhatsApp buttons.

What each page does, how it looks and its key wording are in [docs/plan.md](docs/plan.md), and progress is in [docs/tracker.md](docs/tracker.md). Read the parts your task touches.

## Stack

- **Astro 7** building static pages. No client-side JavaScript unless a page truly needs it.
- **Tailwind CSS 4,** using the same design settings as AG Hub (theme variables, no raw values).
- **Images** through Astro's image pipeline: resized and compressed at build time.
- **TypeScript 6** with `astro check` for typechecking (`astro check` doesn't support TypeScript 7 yet; move up when it does), **Biome** for lint and format, **pnpm 12**.
- **Stylesheets are never inlined** (`build.inlineStylesheets: 'never'`), so the strict Content Security Policy holds.
- **Packaging:** a small Docker image holding the built pages and Caddy to serve them. It runs alongside AG Hub on the same setup.
- **CI** on GitHub Actions: typecheck, lint and build on every push. A merge to `main` deploys to staging, and a version tag deploys to live after a manual approval.

How to install, run, test and build is added here once the project is scaffolded.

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
