"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const easeOut = [0.25, 0.1, 0, 1] as const;

const contact = [
  {
    label: "Email",
    value: "gorulesaravk13@gmail.com",
    href: "mailto:gorulesaravk13@gmail.com",
    cursor: "MAIL",
  },
  {
    label: "Phone",
    value: "+91 89994 43918",
    href: "tel:+918999443918",
    cursor: "CALL",
  },
  {
    label: "WhatsApp",
    value: "@imsarsss",
    href: "https://wa.me/918999443918",
    cursor: "CHAT",
  },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/imsarssss/", cursor: "FOLLOW" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sara-gorule/", cursor: "VIEW" },
  { label: "GitHub", href: "https://www.github.com/Saragorule13", cursor: "CODE" },
  { label: "LeetCode", href: "https://leetcode.com/u/SaraGorule/", cursor: "SOLVE" },
];

export default function CTASection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="contact" className="bg-black px-8 py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: easeOut }}
          data-cursor
          className="text-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.h2
            animate={{ scale: isHovered ? 1.02 : 1 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="cursor-pointer text-4xl font-black leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            LET&apos;S BUILD
            <br />
            YOUR VISION
          </motion.h2>
          <motion.div
            className="mx-auto mt-2 h-[2px] bg-white"
            initial={{ width: 0 }}
            animate={{ width: isHovered ? "60%" : "0%" }}
            transition={{ duration: 0.6, ease: easeOut }}
          />
          <motion.p
            className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-zinc-400"
            animate={{ opacity: isHovered ? 1 : 0.6 }}
          >
            Have an idea? Let&apos;s talk.
          </motion.p>
        </motion.div>

        <div className="mt-24 grid gap-12 border-t border-zinc-800 pt-12 md:grid-cols-2">
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
              Reach me
            </h3>
            <ul>
              {contact.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    data-cursor
                    data-cursor-text={item.cursor}
                    className="group flex items-baseline justify-between gap-6 border-b border-zinc-800 py-5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                      {item.label}
                    </span>
                    <span className="text-right text-lg font-semibold text-zinc-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white md:text-xl">
                      {item.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
              Elsewhere
            </h3>
            <ul>
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor
                    data-cursor-text={item.cursor}
                    className="group flex items-baseline justify-between gap-6 border-b border-zinc-800 py-5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                      {item.label}
                    </span>
                    <span className="text-lg font-semibold text-zinc-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white md:text-xl">
                      <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Sara Gorule. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.2em]">
            Designed &amp; built by me
          </p>
        </div>
      </div>
    </section>
  );
}