# SettleUp

SettleUp is a responsive group-expense dashboard built with React, TypeScript and Vite. It includes a local demo sign-in, shared-expense tracking, group views, settlement actions and spending charts, formatted for Indian rupees.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` for a production build and `npm run lint` to check the source.

## Demo

Open the app and choose **Continue with demo account** on the sign-in page. Demo expenses, groups and settlements live in Redux state in the browser session. Register and email/password sign-in also run locally; no authentication server is configured. The optional Axios client reads its API base URL from `VITE_API_URL` and defaults to `/api`.

## Frontend structure

- `src/pages` contains the dashboard, auth screens and group, expense, settlement and settings routes.
- `src/components` contains the responsive app shell, expense form, charts and reusable list/card UI.
- `src/redux` owns the authentication, expense, group and settlement state.
- `src/utils/validation.ts` defines the Zod schemas used by the React Hook Form screens.
