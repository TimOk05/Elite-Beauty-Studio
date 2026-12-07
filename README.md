# Elite Beauty Studio — website concept

A responsive English-language demo for Elite Beauty Studio in Bedford. Plain HTML, CSS and JavaScript; no runtime dependencies or backend. Published files live only in `docs/`.

[Open the published demo](https://timok05.github.io/Elite-Beauty-Studio/)

```powershell
npm ci
npx playwright install chromium
npm start
```

Open http://127.0.0.1:4318/Elite-Beauty-Studio/ . The server intentionally uses the GitHub Pages base path. To change the port, set `PORT` before starting. Browser tests use port 4318.

```powershell
npm run check
npm test
```

`npm run check` checks application/server JavaScript syntax. Playwright checks responsive layouts, resources, navigation, treatment routes, dialogs, enquiry validation and copying, gallery, keyboard handling and reduced motion. Screenshots/traces are kept under the system temporary directory `elite-beauty-studio-review`, outside the publish directory. There is no build step.

GitHub Pages configuration: `main`, `/docs`. The site is labelled as a preview and uses `noindex, nofollow`; this does not restrict access. `robots.txt` allows crawlers to read the noindex directive. No production canonical, sitemap or unverified business structured data is emitted.

The enquiry planner has no network submission. Booking and WhatsApp buttons are ordinary links to the business's published channels; opening them does not confirm an appointment. Browser tests do not send messages or make bookings.

See [DESIGN.md](DESIGN.md), [ASSETS.md](ASSETS.md) and [DEMO-HANDOFF.md](DEMO-HANDOFF.md) for visual decisions, provenance and acceptance notes.
