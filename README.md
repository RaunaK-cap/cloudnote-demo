# CloudNote (demo)

A demo SaaS landing page used as the test ground for [FlagPilot](https://github.com/RaunaK-cap/flag0smith).
FlagPilot's agent opens pull requests here to run Flagsmith A/B tests, mostly on `sections/pricing.tsx`.

- `lib/flagsmith.tsx` — Flagsmith setup: anonymous visitor id, `useExperiment(flag, fallback)`, `track(event)`
- Every pricing button sends the `checkout_click` event (the experiment metric)

```bash
bun install
cp .env.example .env.local   # add your Flagsmith client-side environment key
bun dev
```

Without a key the page works and everyone sees the control version.
