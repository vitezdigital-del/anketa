# Anketa

Frontend-only Serbian survey prototype. Answers stay in memory for the current session and are not saved.

## Local development

Open `public/index.html` in a browser, or serve the `public` folder:

```bash
python -m http.server 8080 --directory public
```

Then visit `http://localhost:8080`.

Preview with Cloudflare:

```bash
npx wrangler dev
```

## Change survey questions

Edit `public/js/questions.js`. Each question needs `id`, `question`, `options`, `required`, and `allowOther`. If `allowOther` is `true`, the last option must be `Ostalo`.

## Change landing and completion copy

Edit the fields at the top of `public/js/questions.js`:

- `title`
- `intro`
- `duration`
- `startLabel`
- `completeTitle`
- `completeMessage`

## Change colors and design

Edit CSS variables in `public/css/styles.css` under `:root` (`--color-primary`, `--color-background`, `--radius-md`, `--space-*`, and so on).

## Deploy to Cloudflare

This project uses Workers Static Assets (not Workers Sites).

The GitHub repo is `vitezdigital-del/anketa`. The Cloudflare Worker name is `anketiranje-prosvetnih-radnika`.

1. Push this project to the `main` branch of that GitHub repo.
2. In Cloudflare, leave the build command empty.
3. Deploy command: `npx wrangler deploy`.
4. Enable the `workers.dev` subdomain under **Domains**.

Or from this folder:

```bash
npx wrangler deploy
```

`wrangler.jsonc` points `assets.directory` at `./public`.
