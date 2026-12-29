"use client";

import { useRef, useState } from "react";
import styles from "./Projects.module.css";
import Image from "next/image";

const projects = [
  {
    title: "Jackie",
    description:
      "Local AI desktop assistant capable of voice interaction, application control, and local LLM execution.",
    tags: ["Python", "Ollama", "Node.js", "Desktop"],
    role: "Full Stack Developer",
    year: "2025",
    live: "#",
    github: "https://github.com/Saragorule13/jackie",
    image: "/images/projects/jackie.png",
  },
  {
    title: "SocialIQ",
    description:
      "AI-powered social media analytics dashboard providing intelligent insights using Langflow and Astra DB.",
    tags: ["React", "Node.js", "Langflow", "MongoDB"],
    role: "Full Stack Developer",
    year: "2026",
    live: "https://social-iq-5jky.vercel.app/",
    github: "https://github.com/Saragorule13/SocialIQ",
    image: "/images/projects/socialiq.png",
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
        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-ink/55">
          Selected projects
        </h2>
        <div className={styles.meta} aria-live="polite">
          <div key={project.title} className={styles.reveal}>
            <h3>{project.title}</h3>
            <div className={styles.byline}>{project.role} <span>/</span> {project.year}</div>
          </div>
        </div>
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
                  transform: `translate3d(${d * 101 - 50}%, ${d * -34 - 50}%, 0) rotate(${-6 * depth}deg) scale(${1 - depth * .15})`,
                  transition: offset ? "none" : undefined,
                }}
                onClick={(event) => {
                  if (!event.detail || !gesture.current.moving) select(index);
                }}>
                <span className={styles.frame}>
                  {item.image ? (
                    <Image src={item.image} alt="" fill draggable={false} sizes="(max-width: 760px) 78vw, 48vw" />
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
        <div className={styles.footer}>
          <div className={styles.index}>0{active + 1} <span>/ 0{projects.length}</span></div>
          <div key={active} className={styles.reveal}>
            <p>{project.description}</p>
            <div className={styles.stack}>{project.tags.join("  ·  ")}</div>
          </div>
          <div className={styles.links}>
            <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            {project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer">Live site ↗</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
