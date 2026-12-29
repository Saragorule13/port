This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Spotify card

The Spotify stamp in the top-right of the hero shows your now-playing or last-played track. Clicking the stamp (or the pixel girl's head) plays a 30-second preview when available, otherwise opens the track in Spotify.

1. Create an app at [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard) and copy its Client ID and Client Secret.
2. In the app settings, add these Redirect URIs:
   - `http://localhost:3000/api/spotify/callback`
   - `https://<your-production-domain>/api/spotify/callback`
3. Copy `.env.example` to `.env.local` and fill in `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET`.
4. Restart the dev server, then open [http://localhost:3000/api/spotify/login](http://localhost:3000/api/spotify/login) and approve access. The page shows your `SPOTIFY_REFRESH_TOKEN`.
5. Paste the refresh token into `.env.local` (and into your host's environment variables) and restart/redeploy.

The card polls `/api/spotify`, which reads `/me/player/currently-playing` and falls back to `/me/player/recently-played` when nothing is playing.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
