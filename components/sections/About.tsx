"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const easeOut = [0.25, 0.1, 0, 1] as const;

const rotatingWords = [
  "software",
  "full-stack apps",
  "AI tools",
  "little details",
];

const categories = [
  {
    label: "Books",
    note: "on the shelf",
    items: [
      "A Thousand Splendid Suns",
      "And Then There Were None",
      "The Help",
      "1984",
      "Never Let Me Go",
    ],
  },
  {
    label: "Films",
    note: "on repeat",
    items: [
      "Shiva Baby",
      "Mulholland Drive",
      "Arrival",
      "Hereditary",
      "Room",
    ],
  },
  {
    label: "Music",
    note: "on rotation",
    items: [
      "Every Shade of Blue",
      "Folklore",
      "Locals 4",
      "Evermore",
      "If I Could Make It Go Quiet",
    ],
  },
];

const marqueeItems = [
  "AI",
  "Local LLMs",
  "Full-Stack",
  "UI Details",
  "Music",
  "Books",
  "Films",
];

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((v) => (v + 1) % rotatingWords.length),
      2000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex items-baseline whitespace-nowrap">
      <span className="relative inline-block overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={rotatingWords[index]}
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            exit={{ y: "-105%" }}
            transition={{ duration: 0.45, ease: easeOut }}
            className="inline-block"
          >
            {rotatingWords[index]}
          </motion.span>
        </AnimatePresence>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-black" />
      </span>
    </span>
  );
}

function Keyword({ children }: { children: React.ReactNode }) {
  return (
    <span className="group relative inline-block cursor-pointer">
      <span className="font-semibold text-zinc-900">{children}</span>
      <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-black transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </span>
  );
}

function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white px-8 py-32">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-zinc-400"
        >
          About
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="max-w-4xl text-4xl font-black leading-[1.02] tracking-tight text-black md:text-6xl"
        >
          Hi, I&apos;m Sara — I build <RotatingWord />
          <br />
          that are useful &amp; enjoyable.
        </motion.h3>

        <FadeUp delay={0.1}>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-zinc-600">
            A Computer Science student who likes software that&apos;s both
            practical and a pleasure to use. Most days I&apos;m experimenting
            with <Keyword>AI</Keyword>, building{" "}
            <Keyword>full-stack applications</Keyword>, or obsessing over{" "}
            <Keyword>UI details</Keyword> until everything clicks.
          </p>
        </FadeUp>

        <FadeUp delay={0.15}>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-600">
            Lately I&apos;m deep in <Keyword>local LLMs</Keyword> and
            on-device AI — like{" "}
            <a
              href="#projects"
              data-cursor
              data-cursor-text="VIEW"
              className="group relative inline-block font-semibold text-zinc-900"
            >
              Jackie
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-black transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
            , an assistant that runs entirely offline. I love understanding how
            things work under the hood and turning ideas into products people
            actually use.
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-600">
            When I step away from the keyboard I like slowing down — sketching
            when inspiration hits, losing myself in a book, and discovering
            films worth adding to{" "}
            <a
              href="https://letterboxd.com"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              data-cursor-text="REEL"
              className="group relative inline-block font-semibold text-zinc-900"
            >
              Letterboxd
              <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-black transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
            . Here&apos;s what&apos;s on rotation right now.
          </p>
        </FadeUp>

        <div className="mt-20">
          <div className="mb-10 flex items-baseline justify-between">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-400">
              Off the clock
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300">
              05 each
            </span>
          </div>
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {categories.map((category) => (
              <div key={category.label}>
                <div className="mb-6 flex items-baseline justify-between border-b border-zinc-900 pb-3">
                  <h4 className="text-lg font-black tracking-tight text-zinc-900">
                    {category.label}
                  </h4>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-400">
                    {category.note}
                  </span>
                </div>
                <ol>
                  {category.items.map((item, i) => (
                    <li
                      key={item}
                      className="group flex cursor-pointer items-baseline justify-between gap-4 border-b border-zinc-200 py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[10px] font-bold tabular-nums text-zinc-300 transition-colors duration-300 group-hover:text-zinc-900">
                          0{i + 1}
                        </span>
                        <span className="text-base font-semibold text-zinc-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-zinc-900 md:text-lg">
                          {item}
                        </span>
                      </span>
                      <span className="-translate-x-2 text-zinc-900 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        &rarr;
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24 overflow-hidden border-t border-zinc-200 pt-8">
        <motion.div
          className="flex w-max whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="mx-6 text-sm font-bold uppercase tracking-[0.25em] text-zinc-300"
            >
              {item}
              <span className="ml-12 inline-block h-1 w-1 rounded-full bg-zinc-300" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}