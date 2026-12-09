# GilutongMama

A responsive Filipino home-cooked food business website built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide React.

## Requirements

- Node.js 20.9 or later
- npm

## Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run the production checks with:

```bash
npm run lint
npm run build
npm start
```

## Update the website

- **Menu:** Edit the `dishes` list in `src/app/page.tsx`. Each entry includes its description, sample price, image, and accessible image text. Replace the sample menu and prices with confirmed business details before publishing them as final.
- **Food photography:** The sample photos are stored in `public/images/` and referenced from `src/app/page.tsx`. Replace them with your own licensed photos when available; the site serves its current photos locally and does not depend on a third-party image service at runtime.
- **Business details:** Replace the mobile, Facebook, email, and location placeholders in `src/app/page.tsx` and `src/components/site-footer.tsx`. The Message Us link currently points to the contact details on the home page; connect it to the business's Messenger page once that URL is known.
- **Brand and page copy:** Update the copy in `src/app/page.tsx`, `src/app/order/page.tsx`, and `src/components/site-footer.tsx`. The ordering page is informational only and does not submit orders or process payments.
- **Styling:** Shared colors, responsive layouts, and component styles are in `src/app/globals.css`.

No environment variables are required for the current site.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected Next.js defaults and deploy. No environment variables are needed.

Alternatively, install and authenticate the Vercel CLI, then run `vercel` to link the project and `vercel --prod` for a production deployment.
