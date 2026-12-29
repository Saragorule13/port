import { NextResponse, type NextRequest } from "next/server";
import { exchangeCode, getSpotifyRedirectUri } from "@/lib/spotify";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function page(title: string, body: string, status = 200) {
  return new NextResponse(
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fcfaf6; color: #1c1c1c; font-family: ui-sans-serif, system-ui, sans-serif; }
  main { width: min(640px, 90vw); padding: 32px; border-radius: 18px; background: white; box-shadow: 0 20px 60px #0001; }
  h1 { margin: 0 0 16px; font-size: 22px; letter-spacing: -.02em; }
  p { margin: 0 0 12px; line-height: 1.55; color: #444; }
  pre { margin: 12px 0; padding: 14px 16px; border-radius: 10px; background: #161616; color: #1ed760; overflow-wrap: anywhere; white-space: pre-wrap; }
  code { font-family: ui-monospace, monospace; font-size: .9em; }
</style>
</head>
<body><main><h1>${escapeHtml(title)}</h1>${body}</main></body>
</html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const error = params.get("error");
  if (error) {
    return page(
      "Spotify authorization failed",
      `<p>Spotify returned: <code>${escapeHtml(error)}</code></p>`,
      400
    );
  }

  const code = params.get("code");
  const state = params.get("state");
  const expectedState = request.cookies.get("spotify_auth_state")?.value;
  if (!code || !state || !expectedState || state !== expectedState) {
    return page(
      "Invalid authorization response",
      `<p>Missing code or state mismatch. Start again from <code>/api/spotify/login</code>.</p>`,
      400
    );
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return page(
      "Spotify not configured",
      `<p>Set <code>SPOTIFY_CLIENT_ID</code> and <code>SPOTIFY_CLIENT_SECRET</code> in <code>.env.local</code> first.</p>`,
      503
    );
  }

  const redirectUri = getSpotifyRedirectUri(request.nextUrl.origin);
  let tokens;
  try {
    tokens = await exchangeCode(code, redirectUri);
  } catch (err) {
    console.error("Spotify token exchange failed:", err);
    return page(
      "Token exchange failed",
      `<p>Spotify rejected the token exchange. Make sure <code>${escapeHtml(redirectUri)}</code> is listed as a Redirect URI in your Spotify app settings.</p>`,
      502
    );
  }

  if (!tokens.refresh_token) {
    return page(
      "No refresh token returned",
      `<p>Spotify did not return a refresh token. Remove the app from your Spotify account settings and try again.</p>`,
      502
    );
  }

  const res = page(
    "Spotify connected",
    `<p>Add this line to <code>.env.local</code> (and to your host's environment variables):</p>
<pre>SPOTIFY_REFRESH_TOKEN=${escapeHtml(tokens.refresh_token)}</pre>
<p>Keep <code>${escapeHtml(redirectUri)}</code> listed as a Redirect URI in your Spotify app settings.</p>
<p>Then restart the dev server (or redeploy) — the Spotify stamp in the top-right of the hero will show your last played track.</p>`
  );
  res.cookies.set("spotify_auth_state", "", { path: "/", maxAge: 0 });
  return res;
}
