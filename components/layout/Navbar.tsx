"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

const socialLinks = [
  { label: "GITHUB", href: "https://github.com/Saragorule13" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/sara-gorule/" },
  { label: "LEETCODE", href: "https://leetcode.com/u/SaraGorule/" },
  { label: "EMAIL", href: "mailto:gorulesaravk13@gmail.com" },
];

const staggerItem = (i: number) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.76, 0, 0.24, 1] as const },
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: { delay: i * 0.04, duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
  },
});

const easeOut = [0.76, 0, 0.24, 1] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setMenuOpen(false);
      const id = href.replace("#", "");
      if (id === "home") {
        lenis?.scrollTo(0, { duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      } else {
        const el = document.getElementById(id);
        if (el) {
          lenis?.scrollTo(el, { duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        }
      }
    },
    [lenis]
  );

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: easeOut }}
        className="fixed top-0 left-0 right-0 z-50 flex h-[76px] items-center px-6 md:px-10 lg:px-14"
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <button
            onClick={() => handleNavClick("#home")}
            className="relative z-50"
          >
            <motion.span
              animate={{ color: menuOpen ? "#ffffff" : "#0a0a0a" }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="text-sm font-bold uppercase tracking-widest"
            >
              SG
            </motion.span>
          </button>

          <button
            onClick={toggleMenu}
            data-cursor
            className="relative z-50 flex items-center gap-2"
          >
            <motion.span
              animate={{ color: menuOpen ? "#ffffff" : "#0a0a0a" }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="text-[11px] font-medium uppercase tracking-[0.2em]"
            >
              {menuOpen ? "CLOSE" : "MENU"}
            </motion.span>
            <motion.span
              animate={{
                rotate: menuOpen ? 45 : 0,
                color: menuOpen ? "#ffffff" : "#0a0a0a",
              }}
              transition={{ duration: 0.4, ease: easeOut }}
              className="text-sm"
            >
              ✣
            </motion.span>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="fixed inset-0 z-40 bg-[#1a1a1a]/90"
          >
            <div className="mx-auto flex h-full max-w-7xl flex-col px-6 md:px-10 lg:px-14">
              <div className="flex flex-1 items-center justify-end">
                <div className="flex flex-col items-end gap-4 md:gap-6">
                  {navItems.map((item, i) => (
                    <motion.button
                      key={item.label}
                      variants={staggerItem(i)}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onClick={() => handleNavClick(item.href)}
                      data-cursor
                      className="group text-right text-4xl font-bold uppercase tracking-tight text-white/90 transition-colors hover:text-white md:text-5xl lg:text-6xl"
                    >
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        {item.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="flex items-end justify-between pb-12 md:pb-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: easeOut }}
                  className="flex flex-col gap-1"
                >
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                    FULL-STACK DEVELOPER
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                    BUILDING MODERN WEB EXPERIENCES
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                    WITH CREATIVE INTERACTIONS.
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: easeOut }}
                  className="flex flex-col items-end gap-2"
                >
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      data-cursor
                      data-cursor-text={
                        link.label === "GITHUB" ? "CODE" :
                        link.label === "LINKEDIN" ? "VIEW" :
                        link.label === "LEETCODE" ? "SOLVE" : "MAIL"
                      }
                      className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 transition-all duration-300 hover:text-white hover:translate-x-0.5"
                    >
                      {link.label}
                    </a>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
