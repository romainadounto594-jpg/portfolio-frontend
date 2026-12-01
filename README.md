# Roseusse Portfolio

Frontend React/Vite for the portfolio and its admin interface.

## Local development

```bash
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` to the Laravel API URL, including `/api`.

## Deploy to Vercel

Import this repository (`portfolio-frontend`) as a Vercel project. Use the repository root as the project root, `npm run build` as the build command, and `dist` as the output directory.

Add the `VITE_API_URL` environment variable in Vercel, for example:

```text
https://<render-api-host>/api
```

The `vercel.json` rewrite supports direct navigation to React Router routes such as `/admin/login`.
