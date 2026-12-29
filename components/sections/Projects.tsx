"use client";

import { useRef, useState } from "react";
import styles from "./Projects.module.css";
import Image from "next/image";

type Project = {
  title: string;
  role: string;
  description: string;
  tags?: string[];
  highlight?: string;
  year?: string;
  github?: string;
  live?: string;
  image?: string;
  cover?: [string, string, string];
};

const projects: Project[] = [
  {
    title: "LedgerFlow",
    role: "Agentic AI · FinTech · Full-Stack Development",
    description: "An AI bookkeeping agent for Indian MSMEs that turns WhatsApp messages, invoices, voice notes and payment records into validated accounting entries. It supports multiple languages, flags duplicates and lets a person approve entries before they reach TallyPrime.",
    tags: ["FastAPI", "PostgreSQL", "LangGraph", "Superlinked SIE", "WhatsApp Integration", "Tally XML"],
    highlight: "Infer-a-thon Top 12 finalist among 200+ teams from 60+ countries.",
    cover: ["#073e36", "#c5fa92", "M10 12H54V20H10ZM10 28H36V36H10ZM10 44H26V52H10ZM34 46L40 52L55 34"],
  },
  {
    title: "Redeliver",
    role: "Agentic AI · E-commerce · Logistics",
    description: "An AI agent that helps customers recover failed deliveries through multilingual WhatsApp-style conversations. It validates addresses, reschedules deliveries, sends reminders and hands conversations over to a human when needed. It integrates with transportation management systems.",
    tags: ["Next.js", "TypeScript", "Superlinked SIE", "REST APIs", "Server-Sent Events"],
    cover: ["#ff582e", "#fff5dc", "M8 32A24 24 0 1 1 32 56H12M20 44L8 56L20 64M22 32H44M34 22L44 32L34 42"],
  },
  {
    title: "Jackie",
    description:
      "A privacy-first desktop assistant that runs entirely on your computer. It detects a wake word, recognizes speech and selects the right tools to automate system tasks without cloud inference.",
    tags: ["Python", "Ollama", "Qwen", "Faster Whisper", "OpenWakeWord", "Docker"],
    role: "Generative AI · Desktop Automation",
    year: "2025",
    live: "#",
    github: "https://github.com/Saragorule13/jackie",
    image: "/images/projects/jackie.png",
  },
  {
    title: "SocialIQ",
    description:
      "An AI-powered social media analytics platform that analyzes sentiment, uncovers audience insights, measures engagement and recommends ways to improve performance.",
    tags: ["React", "Vite", "Tailwind CSS", "FastAPI", "Astra DB", "Apify", "DistilBERT", "DeepSeek"],
    role: "Artificial Intelligence · Data Analytics · Full-Stack Development",
    highlight: "VNPS 2025 winner and national-level runner-up.",
    year: "2026",
    live: "https://social-iq-5jky.vercel.app/",
    github: "https://github.com/Saragorule13/SocialIQ",
    image: "/images/projects/socialiq.png",
  },
  {
    title: "ProteinGT",
    role: "Deep Learning · Bioinformatics · Research",
    description: "A graph transformer framework for de novo protein function prediction that combines amino acid sequences, pretrained protein embeddings and three-dimensional structural information.",
    tags: ["Python", "PyTorch", "PyTorch Geometric", "ESM-2", "AlphaFold", "MMseqs2"],
    highlight: "5,605 proteins across 65 enzyme classes · 85.86% Micro-F1 · 71.7% Macro-F1 · 84.39% Weighted-F1",
    cover: ["#19183d", "#afaaff", "M6 32C6 0 58 0 58 32S6 64 6 32ZM32 6C64 6 64 58 32 58S0 6 32 6ZM32 27V37M27 32H37"],
  },
  {
    title: "Axisol",
    role: "Web Design · UI/UX · Frontend Development",
    description: "Redesigned and redeveloped Axisol’s corporate website with a modern visual identity, responsive layouts and clearer navigation to make the site easier to use.",
    cover: ["#e1e7ee", "#172c46", "M6 54L32 8L58 54ZM20 54L32 32L44 54"],
  },
  {
    title: "Abhyas Kendra",
    role: "Full-Stack Development · EdTech",
    description: "A full-stack educational platform with responsive interfaces, backend services, database management and integrated online payments.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Razorpay", "Firebase Hosting"],
    cover: ["#ffdc75", "#5e301e", "M32 54Q22 44 6 46V12Q22 10 32 20Q42 10 58 12V46Q42 44 32 54V20"],
  },
  {
    title: "Jarvis AI",
    description:
      "AI-powered virtual assistant integrating Google's Gemini API with a React frontend and Python backend for intelligent, conversational interactions.",
    tags: ["React", "Python", "FastAPI", "Gemini API"],
    role: "Full Stack Developer",
    year: "2024",
    live: "#",
    github: "https://github.com/Saragorule13/Jarvis-AI",
    image: undefined,
  },
  {
    title: "MLSC Events",
    description:
      "Modern event websites and landing pages for Microsoft Learn Student Chapter, built with responsive layouts, smooth animations, and performance-optimized accessible design.",
    tags: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    role: "Frontend Developer",
    year: "2024",
    live: "https://mlsc-vcet-official.web.app/",
    github: "https://github.com/Microsoft-Learn-Students-Club/MLSC-website",
    image: "/images/projects/mlsc.png",
  },
  {
    title: "Portfolio",
    description:
      "A modern developer portfolio showcasing projects, skills, and experience with interactive animations, responsive layouts, and SEO-friendly architecture.",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    role: "Developer",
    year: "2026",
    live: "#",
    github: "https://github.com/Saragorule13/portfolio",
    image: "/images/projects/portfolio.png",
  },
];

const clamp = (index: number) => Math.max(0, Math.min(projects.length - 1, index));

export default function Projects() {
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const gesture = useRef({ x: 0, time: 0, moving: false, down: false });
  const project = projects[active];

  function select(index: number) {
    const next = clamp(index);
    const cards = track.current?.querySelectorAll("button");
    if (track.current?.contains(document.activeElement)) {
      cards?.[next].focus({ preventScroll: true });
    }
    setActive(next);
    setOffset(0);
  }

  return (
    <section id="projects" className={styles.gallery} aria-label="Selected projects">
      <div className={styles.layout}>
        <header className={styles.header}>
          <h2>Selected projects</h2>
          <div className={styles.index}>
            {String(active + 1).padStart(2, "0")} / {projects.length}
            <span aria-hidden="true"><i style={{ width: ((active + 1) / projects.length * 100) + "%" }} /></span>
          </div>
        </header>
        <div ref={track} className={styles.track}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            select(active + (event.key === "ArrowRight" ? 1 : -1));
          }}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            gesture.current = { x: event.clientX, time: event.timeStamp, moving: false, down: true };
            (event.target as HTMLElement).setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const g = gesture.current;
            if (!g.down || !event.isPrimary) return;
            const dx = g.x - event.clientX;
            if (Math.abs(dx) < 5 && !g.moving) return;
            g.moving = true;
            const width = event.currentTarget.querySelector("button")!.offsetWidth;
            setOffset(clamp(active + dx / width) - active);
          }}
          onPointerUp={(event) => {
            const g = gesture.current;
            if (!event.isPrimary || !g.down) return;
            g.down = false;
            if (!g.moving) return;
            const velocity = (g.x - event.clientX) / Math.max(1, event.timeStamp - g.time);
            const distance = Math.abs(offset) + Math.min(.42, Math.abs(velocity) * .45);
            select(active + Math.sign(offset) * Math.floor(distance + .7));
          }}
          onPointerCancel={() => { gesture.current.down = false; setOffset(0); }}>
          {projects.map((item, index) => {
            const d = index - active - offset;
            const depth = Math.min(1, Math.abs(d));
            return (
              <button key={item.title} aria-label={item.title} aria-pressed={index === active}
                tabIndex={index === active ? 0 : -1}
                className={styles.preview}
                style={{
                  transform: `translate3d(${d * 99 - 50}%, ${d * -19 - 50}%, 0) rotate(${-5 * depth}deg) scale(${1 - depth * .13})`,
                  transition: offset ? "none" : undefined,
                }}
                onClick={(event) => {
                  if (!event.detail || !gesture.current.moving) select(index);
                }}>
                <span className={styles.frame}>
                  {item.image ? (
                    <Image src={item.image} alt="" fill draggable={false} sizes="(max-width: 760px) 78vw, 48vw" />
                  ) : item.cover ? (
                    <span className={styles.cover} style={{ backgroundColor: item.cover[0], color: item.cover[1] }}>
                      <svg className={styles.pattern} viewBox="0 0 640 400" fill="none" stroke="currentColor" aria-hidden="true">
                        {Array.from({ length: 48 }, (_, i) => (
                          <ellipse key={i} cx="484" cy="178" rx={108 + i * 2} ry={215 - i * 3}
                            transform={`rotate(${i * (3 + index) + 24} 484 178)`} />
                        ))}
                      </svg>
                      <svg className={styles.mark} viewBox="-4 -4 72 72" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
                        <path d={item.cover[2]} />
                      </svg>
                      <strong>{item.title}</strong>
                    </span>
                  ) : (
                    <span className={styles.jarvis}>
                      <span aria-hidden="true">
                        {Array.from({ length: 43 }, (_, i) => (
                          <i key={i} style={{ height: `${(10 + 85 * Math.sin(i * .58) ** 2 * Math.sin(i * Math.PI / 42) ** 2).toFixed(2)}%` }} />
                        ))}
                      </span>
                      Jarvis AI
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <div className={styles.hint}>↔ &nbsp; Drag to explore</div>
        <div className={styles.footer} aria-live="polite">
          <div key={project.title} className={styles.reveal}>
            <h3>{project.title}</h3>
            <div className={styles.byline}>{project.role}{project.year && <> · {project.year}</>}</div>
            <div className={styles.links}>
              {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              {project.live && project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer">Live site ↗</a>}
            </div>
          </div>
          <div key={active} className={styles.reveal}>
            <p>{project.description}</p>
            {project.highlight && <div className={styles.highlight}>{project.highlight}</div>}
            {project.tags && <ul className={styles.stack}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
          </div>
        </div>
      </div>
    </section>
  );
}
