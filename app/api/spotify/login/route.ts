import { NextResponse, type NextRequest } from "next/server";
import { getSpotifyRedirectUri } from "@/lib/spotify";

const SCOPES = [
  "user-read-playback-state",
  "user-read-currently-playing",
  "user-read-recently-played",
].join(" ");

export async function GET(request: NextRequest) {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return new NextResponse(
      "Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first, then reload this page.",
      { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }

  const redirectUri = getSpotifyRedirectUri(request.nextUrl.origin);
  const callback = new URL(redirectUri);
  // Issue the state cookie on the same host that will receive the callback.
  if (process.env.NODE_ENV === "development" &&
      ["127.0.0.1", "localhost"].includes(callback.hostname) &&
      request.headers.get("host") !== callback.host) {
    return NextResponse.redirect(new URL("/api/spotify/login", callback));
  }
  const state = crypto.randomUUID();
  const authorize = new URL("https://accounts.spotify.com/authorize");
  authorize.searchParams.set("response_type", "code");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("redirect_uri", redirectUri);
  authorize.searchParams.set("scope", SCOPES);
  authorize.searchParams.set("state", state);

  const res = NextResponse.redirect(authorize);
  res.cookies.set("spotify_auth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: 600,
  });
  return res;
}
