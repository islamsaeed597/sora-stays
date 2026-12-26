# SORA

SORA is a booking site for architect-designed homes and small stays, with an admin area for the people who run it.

**Live demo:** https://sora-stays-app.vercel.app

## What you can do

**As a guest**

- Search and filter homes, save favourites and compare up to three side by side
- Book dates with the total worked out as you choose, then see the booking under My Trips
- Leave a review

**As an admin**

- Add, edit, publish and delete homes
- Confirm or cancel reservations
- See customers, payments and revenue

## Demo accounts

Open `/login` and choose **Demo Guest** or **Demo Admin**. No password is needed. Sign-in is simulated and payments are not real.

## Demo data

Every name, number and order is made up. Your changes are saved in your own browser with `localStorage`, so other visitors never see them. **Reset demo** in the bar at the top restores the original data.

## Built with

React 19, Vite, Tailwind CSS and React Router. Photos come from Pexels.

## Run it

Needs Node.js 20.19 or newer. There is nothing to configure: no server, database or environment variables.

```bash
npm install
npm run dev
```

`npm run build` writes the production files to `dist`.

## Deploy

The site is static. On Vercel, import the repository and keep the Vite preset. `vercel.json` sends every path to `index.html`, so refreshing an inner page works.
