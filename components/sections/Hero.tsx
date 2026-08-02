"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const easeOut = [0.76, 0, 0.24, 1] as const;

const roles = ["Full-Stack Developer", "AI Explorer", "UI Obsessed", "CS Student"];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Saragorule13", cursor: "CODE" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sara-gorule/", cursor: "VIEW" },
  { label: "LeetCode", href: "https://leetcode.com/u/SaraGorule/", cursor: "SOLVE" },
  { label: "Email", href: "mailto:gorulesaravk13@gmail.com", cursor: "MAIL" },
];

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 200);
    } else {
      timeout = setTimeout(
        () =>
          setText(current.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 40 : 75
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return (
    <span className="inline-flex min-h-[1.2em] items-baseline font-mono">
      <span>{text}</span>
      <span className="animate-blink ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-zinc-900">
        &nbsp;
      </span>
    </span>
  );
}

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = resumeOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [resumeOpen]);

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col overflow-hidden bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 items-end px-6 pb-14 sm:px-10 md:pb-16 lg:px-14 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: easeOut }}
          className="w-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: easeOut }}
            className="select-none font-black leading-[0.85] tracking-[-0.04em] text-black"
            style={{ fontSize: "clamp(3.6rem, 19vw, 26rem)" }}
          >
            <span className="inline-flex flex-wrap items-baseline">
              Sara
              <button
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setResumeOpen(true)}
                data-cursor
                data-cursor-text="PDF"
                className="relative inline-flex cursor-pointer items-center text-black pl-1.5"
                aria-label="View Resume"
              >
                <span
                  className="md:hidden rounded-full bg-black"
                  style={{
                    width: "0.2em",
                    height: "0.2em",
                    marginTop: "-0.02em",
                    animation: "breathing 10s ease-in-out infinite",
                  }}
                />
                <span className="hidden md:inline-flex items-center gap-3 ml-4">
                  <span
                    className="rounded-full bg-black transition-all duration-300 ease-out"
                    style={{
                      width: isHovered ? "0.28em" : "0.18em",
                      height: isHovered ? "0.28em" : "0.18em",
                      marginTop: isHovered ? "-0.06em" : "-0.02em",
                      animation: isHovered ? "none" : "breathing 10s ease-in-out infinite",
                    }}
                  />
                  <span
                    className="flex items-center gap-1.5 overflow-hidden transition-all duration-300 ease-out"
                    style={{
                      maxWidth: isHovered ? "8em" : "0",
                      opacity: isHovered ? 1 : 0,
                    }}
                  >
                    <svg
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[0.18em] w-[0.18em] flex-shrink-0"
                    >
                      <path d="M3 11L11 3M11 3H5M11 3V9" />
                    </svg>
                    <span className="text-[0.12em] font-bold uppercase tracking-[0.15em] whitespace-nowrap">
                      View Resume
                    </span>
                    <span className="h-[1px] w-full bg-black mt-0.5" />
                  </span>
                </span>
              </button>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
            className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-zinc-600 md:mt-5 md:text-base"
          >
            <Typewriter words={roles} />
          </motion.p>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-6 md:mt-16">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 md:text-[11px]">
                Computer Science Student
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 md:text-[11px]">
                India
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  data-cursor
                  data-cursor-text={link.cursor}
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400 transition-all duration-300 hover:text-black md:text-xs"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 rotate-90 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-300 lg:block"
      >
        Scroll to explore
      </motion.span>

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
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setResumeOpen(false)}
            />
            <motion.div
              initial={{ y: "100%", borderRadius: "0" }}
              animate={{ y: 0, borderRadius: "0" }}
              exit={{ y: "100%", borderRadius: "0" }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="relative z-10 flex h-full w-full flex-col bg-white"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-4 md:px-10">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Resume
                </span>
                <button
                  onClick={() => setResumeOpen(false)}
                  data-cursor
                  className="flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-zinc-500 transition-colors hover:text-black"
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
                <div className="max-h-[calc(100vh-8rem)] w-full max-w-3xl overflow-auto bg-zinc-50 shadow-sm">
                  <div className="flex aspect-[8.5/11] w-full items-center justify-center">
                    <p className="text-sm text-zinc-400">
                      Resume preview will load here
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center border-t border-zinc-100 px-6 py-5">
                <a
                  href="/resume.pdf"
                  download
                  data-cursor
                  className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-zinc-800"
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