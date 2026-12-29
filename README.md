# Columbus Telangana Association website

React, Tailwind CSS v4, React Router and Motion, built with Vite. Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the build with the production security headers
```

Content lives in `src/data/`, images in `public/`.

## Deploying (Vercel)

1. Import the project. Framework: Vite. Build command `npm run build`, output `dist`.
2. Set the environment variables from `.env.example`, then deploy.

`vercel.json` handles page refreshes, caching and security headers. On another host, configure
the same three things there.

## Forms

Contact, subscribe and membership POST JSON (with a `subject` field) to `VITE_FORM_ENDPOINT`.
The endpoint must allow requests from the site's address, answer with a 2xx status on success,
and do its own validation and spam filtering. Without it, the visitor's email app opens with a
pre-filled message instead.

## Before launch

- Online payments and member login are not built.
- Add a privacy policy approved by CTA: the membership form collects personal details.
- Confirm CTA has permission to publish the names and photos on the leadership pages.
