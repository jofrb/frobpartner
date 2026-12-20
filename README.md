# Fröb Partner

Website for Fröb Partner — equipment rental in the Norrbotten area.
Live at [frobpartner.se](https://frobpartner.se).

## Stack

- Next.js 16 (static export)
- Tailwind CSS v4
- Deployed to GitHub Pages via GitHub Actions

## Dev

Requires [Nix](https://nixos.org). Enter the dev shell:

```bash
nix develop
```

Then start the dev server:

```bash
npm install
npm run dev
```

## Formatting

[Prettier](https://prettier.io) is enforced in CI. Run locally with:

```bash
npm run format
```

## Analytics

Cookie-free analytics via [Umami](https://umami.is) (no cookies, no cookie banner required). Works with both Umami Cloud and self-hosted Umami instances.

The tracker is only loaded when `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set. Configure these [GitHub Actions repository variables](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/store-information-in-variables) (or `.env.local` for local testing, see `.env.example`):

- `NEXT_PUBLIC_UMAMI_WEBSITE_ID` — Umami website UUID (required to enable tracking)
- `NEXT_PUBLIC_UMAMI_SCRIPT_URL` — optional custom script URL for self-hosted Umami (defaults to `https://cloud.umami.is/script.js`)
- `NEXT_PUBLIC_UMAMI_DOMAINS` — optional comma-separated allowed domains (e.g. `frobpartner.se,www.frobpartner.se`)

## Deploy

Merges to `main` automatically deploy via the [deploy workflow](.github/workflows/deploy.yml).
