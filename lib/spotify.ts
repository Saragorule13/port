const TOKEN_URL = "https://accounts.spotify.com/api/token";
const API_URL = "https://api.spotify.com/v1";

export type SpotifyTrack = {
  title: string;
  artists: string;
  album: string;
  image: string | null;
  url: string;
  previewUrl: string | null;
  durationMs: number;
};

export type SpotifyPlayback = {
  configured: boolean;
  track: SpotifyTrack | null;
  isPlaying: boolean;
  progressMs: number;
  playedAt: string | null;
};

type Credentials = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
};

type TokenResponse = {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
  error?: string;
};

type SpotifyApiTrack = {
  id: string;
  type?: string;
  name: string;
  artists: { name: string }[];
  album: { name: string; images: { url: string; width: number | null }[] };
  duration_ms: number;
  preview_url: string | null;
  external_urls?: { spotify?: string };
};

function credentials(): Credentials | null {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) return null;
  return { clientId, clientSecret, refreshToken };
}

export function getSpotifyRedirectUri(origin: string) {
  return process.env.SPOTIFY_REDIRECT_URI ?? `${origin}/api/spotify/callback`;
}

export class SpotifyReconnectRequired extends Error {}

async function tokenRequest(
  params: URLSearchParams,
  clientId: string,
  clientSecret: string
): Promise<TokenResponse> {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
    cache: "no-store",
  });
  const data = (await res.json()) as TokenResponse;
  if (data.error === "invalid_grant" && params.get("grant_type") === "refresh_token") {
    throw new SpotifyReconnectRequired();
  }
  if (!res.ok) {
    throw new Error(
      `Spotify token request failed (${res.status}${data.error ? `: ${data.error}` : ""})`
    );
  }
  return data;
}

export async function exchangeCode(code: string, redirectUri: string) {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) throw new Error("Spotify is not configured");
  return tokenRequest(
    new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    }),
    clientId,
    clientSecret
  );
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string> {
  const creds = credentials();
  if (!creds) throw new Error("Spotify is not configured");
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.value;
  }
  const data = await tokenRequest(
    new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: creds.refreshToken,
    }),
    creds.clientId,
    creds.clientSecret
  );
  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return cachedToken.value;
}

async function apiFetch(path: string, retry = true): Promise<Response> {
  let token = await getAccessToken();
  let res = await fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 401 && retry) {
    cachedToken = null;
    token = await getAccessToken();
    res = await fetch(`${API_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
  }
  return res;
}

function toTrack(track: SpotifyApiTrack): SpotifyTrack {
  const image =
    [...track.album.images].sort((a, b) => (b.width ?? 0) - (a.width ?? 0))[0]
      ?.url ?? null;
  return {
    title: track.name,
    artists: track.artists.map((artist) => artist.name).join(", "),
    album: track.album.name,
    image,
    url:
      track.external_urls?.spotify ??
      `https://open.spotify.com/track/${track.id}`,
    previewUrl: track.preview_url ?? null,
    durationMs: track.duration_ms,
  };
}

const NOT_CONNECTED: SpotifyPlayback = {
  configured: false,
  track: null,
  isPlaying: false,
  progressMs: 0,
  playedAt: null,
};

export async function getSpotifyPlayback(): Promise<SpotifyPlayback> {
  if (!credentials()) return NOT_CONNECTED;

  const currentRes = await apiFetch("/me/player/currently-playing");
  if (currentRes.ok && currentRes.status !== 204) {
    const current = (await currentRes.json()) as {
      is_playing?: boolean;
      progress_ms?: number;
      item?: (SpotifyApiTrack & { type?: string }) | null;
    };
    if (current.item && current.item.type !== "episode") {
      return {
        configured: true,
        track: toTrack(current.item),
        isPlaying: Boolean(current.is_playing),
        progressMs: current.progress_ms ?? 0,
        playedAt: null,
      };
    }
  }

  const recentRes = await apiFetch("/me/player/recently-played?limit=1");
  if (!recentRes.ok) {
    throw new Error(`Spotify recently-played request failed (${recentRes.status})`);
  }
  const recent = (await recentRes.json()) as {
    items?: { track?: SpotifyApiTrack; played_at?: string }[];
  };
  const last = recent.items?.find(
    (item) => item.track && item.track.type !== "episode"
  );
  if (!last?.track) {
    return { configured: true, track: null, isPlaying: false, progressMs: 0, playedAt: null };
  }
  return {
    configured: true,
    track: toTrack(last.track),
    isPlaying: false,
    progressMs: 0,
    playedAt: last.played_at ?? null,
  };
}
