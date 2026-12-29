import { getSpotifyPlayback, SpotifyReconnectRequired } from "@/lib/spotify";

export async function GET() {
  try {
    const playback = await getSpotifyPlayback();
    return Response.json(playback, {
      headers: {
        "Cache-Control": playback.configured
          ? "public, s-maxage=30, stale-while-revalidate=60"
          : "no-store",
      },
    });
  } catch (error) {
    if (error instanceof SpotifyReconnectRequired) {
      return Response.json(
        { configured: false, track: null, isPlaying: false, progressMs: 0, playedAt: null },
        { headers: { "Cache-Control": "no-store" } }
      );
    }
    console.error("Spotify API error:", error);
    return Response.json(
      {
        configured: true,
        track: null,
        isPlaying: false,
        progressMs: 0,
        playedAt: null,
        error: "unavailable",
      },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}
