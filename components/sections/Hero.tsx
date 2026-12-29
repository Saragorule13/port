"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

import PixelGirl from "./PixelGirl";
import { createPlayground } from "./playground";
import SpotifyCard from "@/components/ui/SpotifyCard";
import styles from "./Hero.module.css";

const easeOut = [0.76, 0, 0.24, 1] as const;

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Saragorule13", cursor: "CODE" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sara-gorule/", cursor: "VIEW" },
  { label: "LeetCode", href: "https://leetcode.com/u/SaraGorule/", cursor: "SOLVE" },
  { label: "Email", href: "mailto:gorulesaravk13@gmail.com", cursor: "MAIL" },
];

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const game = useRef<ReturnType<typeof createPlayground> | null>(null);

  useEffect(() => {
    const scene = createPlayground(stage.current!, () => setShowPlayer(open => !open));
    game.current = scene;
    return () => scene.dispose();
  }, []);

  useEffect(() => {
    if (!showPlayer) return;
    function dismiss(event: PointerEvent) {
      const target = event.target as Element;
      if (!player.current?.contains(target) && !target.closest("[data-part][role=button]")) {
        setShowPlayer(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setShowPlayer(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [showPlayer]);

  useEffect(() => {
    if (!resumeOpen) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [resumeOpen]);

  return (
    <section id="home" className={styles.hero}>
      <div ref={stage} className={styles.stage} data-player-open={showPlayer}>

        <div className={styles.wordmark}>
          <h1 aria-label="Sara.">
            {[..."Sara."].map((letter, i) => (
              <span key={i} data-letter="" aria-hidden="true">{letter}</span>
            ))}
          </h1>
          <PixelGirl onActivate={() => setShowPlayer(open => !open)} />
        </div>
        <div className={styles.tools}>
          <button data-grab="" onClick={() => game.current?.toss()}>Drag me <span aria-hidden="true">✥</span></button>
          <button onClick={() => game.current?.reset()} aria-label="Reset animation">↺</button>
        </div>
      </div>
      {showPlayer && (
        <div ref={player} className={styles.spotify}>
          <SpotifyCard />
          <button className={styles.closePlayer} aria-label="Close Spotify player"
            onClick={() => setShowPlayer(false)}>×</button>
        </div>
      )}
      <div className={styles.role}>Full-Stack Developer</div>
      <div className={styles.bar}>
        <span>Computer Science Student<br />India</span>
        <button onClick={() => setResumeOpen(true)}>Résumé ↗</button>
        <div>
          {socialLinks.map(link => (
            <a key={link.label} href={link.href} data-cursor data-cursor-text={link.cursor}
              target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{link.label}</a>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink-dark/50 backdrop-blur-sm"
              onClick={() => setResumeOpen(false)}
            />
            <motion.div
              initial={{ y: "100%", borderRadius: "0" }}
              animate={{ y: 0, borderRadius: "0" }}
              exit={{ y: "100%", borderRadius: "0" }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="relative z-10 flex h-full w-full flex-col bg-paper"
            >
              <div className="flex items-center justify-between border-b border-ink/15 px-6 py-4 md:px-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/45">
                  Resume
                </span>
                <button
                  onClick={() => setResumeOpen(false)}
                  data-cursor
                  className="flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-ink/60 transition-colors hover:text-ink-dark"
                >
                  Close
                  <svg
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="h-3 w-3"
                  >
                    <path d="M3 3L11 11M11 3L3 11" />
                  </svg>
                </button>
              </div>
              <div className="flex flex-1 items-center justify-center overflow-auto p-6 md:p-10">
                <div className="max-h-[calc(100vh-8rem)] w-full max-w-3xl overflow-auto bg-ink/5 shadow-sm">
                  <div className="flex aspect-[8.5/11] w-full items-center justify-center">
                    <p className="text-sm text-ink/45">
                      Resume preview will load here
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center border-t border-ink/15 px-6 py-5">
                <a
                  href="/resume.pdf"
                  download
                  data-cursor
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-paper transition-all duration-300 hover:bg-ink-dark"
                >
                  Download PDF
                  <svg
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3"
                  >
                    <path d="M7 2v10M3 8l4 4 4-4" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
