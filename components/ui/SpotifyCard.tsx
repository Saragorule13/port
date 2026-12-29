"use client";


import {
  useEffect,

  useImperativeHandle,
  useRef,
  useState,
  type RefObject,
} from "react";
import type { SpotifyPlayback } from "@/lib/spotify";
import styles from "./SpotifyCard.module.css";

type Payload = SpotifyPlayback & { error?: string };

export type SpotifyCardHandle = { activate: () => void };

async function requestPlayback(signal?: AbortSignal): Promise<SpotifyPlayback> {
  const res = await fetch("/api/spotify", { cache: "no-store", signal });
  const data = (await res.json()) as Payload;
  if (!res.ok || data.error) {
    throw new Error(data.error ?? `Spotify request failed (${res.status})`);
  }
  return data;
}

function timeAgo(iso: string) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

type Controller = {
  togglePlay(): void;
  destroy(): void;
  addListener(event: "playback_update", listener: (event: { data: { isPaused: boolean } }) => void): void;
};
type EmbedAPI = {
  createController(element: HTMLElement, options: { uri: string; width: string; height: number },
    callback: (controller: Controller) => void): void;
};

let api: Promise<EmbedAPI> | undefined;

function loadPlayer() {
  return api ??= new Promise<EmbedAPI>((resolve, reject) => {
    const host = window as Window & { onSpotifyIframeApiReady?: (value: EmbedAPI) => void };
    host.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.onerror = () => { api = undefined; reject(new Error("Spotify embed unavailable")); };
    document.head.appendChild(script);
  });
}

export default function SpotifyCard({ ref }: { ref: RefObject<SpotifyCardHandle | null> }) {
  const [playback, setPlayback] = useState<SpotifyPlayback | null>(null);
  const [failed, setFailed] = useState(false);
  const [listening, setListening] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const player = useRef<Controller | null>(null);
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const refresh = () => {
      requestPlayback(controller.signal)
        .then((data) => {
          setFailed(false);
          setPlayback(data);

        })
        .catch((error: unknown) => {
          if ((error as Error).name !== "AbortError") setFailed(true);
        });
    };

    refresh();
    const id = setInterval(() => {
      if (!document.hidden) refresh();
    }, 60_000);

    const onVisibility = () => {
      if (!document.hidden) refresh();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      controller.abort();
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const track = playback?.track ?? null;
  const isPlaying = playback?.isPlaying ?? false;

  const id = track?.url.match(/\/track\/([a-zA-Z0-9]+)/)?.[1];

  useEffect(() => {
    if (!id || !mount.current) return;
    const container = mount.current;
    let disposed = false;
    const timeout = setTimeout(() => setBlocked(true), 12000);
    loadPlayer().then(sdk => {
      if (disposed) return;
      const target = document.createElement("div");
      container.replaceChildren(target);
      sdk.createController(target, { uri: "spotify:track:" + id, width: "100%", height: 152 }, controller => {
        if (disposed) return controller.destroy();
        clearTimeout(timeout);
        player.current = controller;
        setBlocked(false);
        setListening(false);
        controller.addListener("playback_update", ({ data }) => {
          if (!disposed) setListening(!data.isPaused);
        });
      });
    }).catch(() => { if (!disposed) setBlocked(true); });
    return () => {
      disposed = true;
      clearTimeout(timeout);
      player.current?.destroy();
      player.current = null;
      container.replaceChildren();
    };
  }, [id]);

  useImperativeHandle(ref, () => ({
    activate() {
      if (player.current) player.current.togglePlay();
      else if (track) window.open(track.url, "_blank", "noopener,noreferrer");
      else if (playback?.configured === false && process.env.NODE_ENV === "development") {
        window.location.assign("/api/spotify/login");
      }
    },
  }));

  return (
    <aside className={styles.card} aria-label="Spotify player">
      <header>
        <span className={styles.wave} data-active={listening} aria-hidden="true">
          <i /><i /><i /><i /><i />
        </span>
        {listening ? "Listening here" : isPlaying ? "Now playing" : "Last played"}
        {track && <a href={track.url} target="_blank" rel="noreferrer">Spotify ↗</a>}
      </header>
      <div ref={mount} className={styles.embed} hidden={!id} />
      {!track ? (
        <p>{failed ? "Spotify is temporarily unavailable" : !playback ? "Loading Spotify…" :
          !playback.configured ? process.env.NODE_ENV === "development" ?
            <a href="/api/spotify/login">Connect Spotify ↗</a> : "Spotify offline"
          : "Nothing played recently"}</p>
      ) : blocked || !id ? (
        <p><a href={track.url} target="_blank" rel="noreferrer">Listen to {track.title} on Spotify ↗</a></p>
      ) : playback?.playedAt && !listening ? <p>Played {timeAgo(playback.playedAt)}</p> : null}
    </aside>
  );
}
