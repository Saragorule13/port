"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "JACKIE",
    description:
      "Local AI desktop assistant capable of voice interaction, application control, and local LLM execution.",
    tags: ["Python", "Ollama", "Node.js", "Desktop"],
    role: "Full Stack Developer",
    year: "2025",
    live: "#",
    github: "https://github.com/Saragorule13/jackie",
    bgFrom: "#17171a",
    bgTo: "#0f0f10",
    image: "/images/projects/jackie.png",
  },
  {
    title: "SOCIALIQ",
    description:
      "AI-powered social media analytics dashboard providing intelligent insights using Langflow and Astra DB.",
    tags: ["React", "Node.js", "Langflow", "MongoDB"],
    role: "Full Stack Developer",
    year: "2026",
    live: "https://social-iq-5jky.vercel.app/",
    github: "https://github.com/Saragorule13/SocialIQ",
    bgFrom: "#1a1a1e",
    bgTo: "#121212",
    image: "/images/projects/socialiq.png",
  },
  {
    title: "JARVIS AI ASSISTANT",
    description:
      "AI-powered virtual assistant integrating Google's Gemini API with a React frontend and Python backend for intelligent, conversational interactions.",
    tags: ["React", "Python", "FastAPI", "Gemini API"],
    role: "Full Stack Developer",
    year: "2024",
    live: "#",
    github: "https://github.com/Saragorule13/Jarvis-AI",
    bgFrom: "#15151a",
    bgTo: "#0d0d10",
    image: undefined,
  },
  {
    title: "MLSC EVENT WEBSITES",
    description:
      "Modern event websites and landing pages for Microsoft Learn Student Chapter, built with responsive layouts, smooth animations, and performance-optimized accessible design.",
    tags: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    role: "Frontend Developer",
    year: "2024",
    live: "https://mlsc-vcet-official.web.app/",
    github: "https://github.com/Microsoft-Learn-Students-Club/MLSC-website",
    bgFrom: "#1e1d22",
    bgTo: "#121218",
    image: "/images/projects/mlsc.png",
  },
  {
    title: "PERSONAL PORTFOLIO",
    description:
      "A modern developer portfolio showcasing projects, skills, and experience with interactive animations, responsive layouts, and SEO-friendly architecture.",
    tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    role: "Developer",
    year: "2026",
    live: "#",
    github: "https://github.com/Saragorule13/portfolio",
    bgFrom: "#1a1a20",
    bgTo: "#111116",
    image: "/images/projects/portfolio.png",
  },
];

const NUM = projects.length;
const easeOut = [0.25, 0.1, 0, 1] as const;

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, s: 1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: x * 16, s: 1.02 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0, s: 1 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry, scale: tilt.s }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      style={{ perspective: 1200, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pct = max > 0 ? el.scrollLeft / max : 0;
    const idx = Math.min(NUM - 1, Math.max(0, Math.round(pct * (NUM - 1))));
    setActive(idx);
  };

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.max(0, Math.min(NUM - 1, i));
    const slide = el.querySelectorAll<HTMLElement>("[data-slide]")[idx];
    slide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  const progress = ((active + 1) / NUM) * 100;

  return (
    <section id="projects" className="relative bg-black">
      <div className="mx-auto w-full max-w-[1500px] px-6 pt-20 md:px-10 lg:px-14">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">
              Selected Work
            </p>
            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              Projects
            </h2>
          </div>
          <div className="hidden items-center gap-6 sm:flex">
            <span className="whitespace-nowrap text-[10px] font-bold tracking-[0.2em] text-zinc-500">
              0{active + 1}
              <span className="text-zinc-700"> / 0{NUM}</span>
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 text-zinc-300 transition-colors hover:border-white hover:text-white disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft />
              </button>
              <button
                onClick={() => goTo(active + 1)}
                disabled={active === NUM - 1}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 text-zinc-300 transition-colors hover:border-white hover:text-white disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 h-px w-full bg-zinc-800">
          <div
            className="h-px bg-zinc-300 transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <div
            key={i}
            data-slide
            className="w-full shrink-0 snap-start px-6 pb-8 md:px-10 lg:px-14"
          >
            <div className="mx-auto flex min-h-[65vh] w-full max-w-[1400px] flex-col items-center justify-center gap-10 lg:flex-row lg:gap-16">
              {i % 2 === 0 ? (
                <>
                  <div className="flex w-full flex-1 items-center justify-center lg:justify-end">
                    <TiltCard className="relative w-full max-w-2xl overflow-hidden rounded-sm">
                      {project.image ? (
                        <div
                          className="relative w-full"
                          style={{ aspectRatio: "16/10" }}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 640px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-full"
                          style={{
                            aspectRatio: "16/10",
                            background: `linear-gradient(135deg, ${project.bgFrom}, ${project.bgTo})`,
                          }}
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 rounded-sm border border-zinc-800/60" />
                    </TiltCard>
                  </div>
                  <div className="flex w-full flex-1 flex-col justify-center lg:pl-8">
                    <ProjectContent project={project} index={i} />
                  </div>
                </>
              ) : (
                <>
                  <div className="order-2 flex w-full flex-1 flex-col justify-center lg:order-1 lg:pr-8">
                    <ProjectContent project={project} index={i} />
                  </div>
                  <div className="order-1 flex w-full flex-1 items-center justify-center lg:order-2 lg:justify-start">
                    <TiltCard className="relative w-full max-w-3xl overflow-hidden rounded-sm">
                      {project.image ? (
                        <div
                          className="relative w-full"
                          style={{ aspectRatio: "16/10" }}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 640px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-full"
                          style={{
                            aspectRatio: "16/10",
                            background: `linear-gradient(135deg, ${project.bgFrom}, ${project.bgTo})`,
                          }}
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 rounded-sm border border-zinc-800/60" />
                    </TiltCard>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pb-16">
        <div className="mx-auto flex max-w-[1500px] items-center justify-center gap-4 px-6 md:justify-start md:px-10 lg:px-14">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-8 bg-zinc-300" : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectContent({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">
        0{index + 1}
      </p>
      <h3 className="mb-4 text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
        {project.title}
      </h3>
      <p className="mb-6 max-w-md text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="inline-block rounded-full border border-zinc-700 px-3 py-1 text-[10px] font-medium text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mb-6 flex gap-10">
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-600">
            Role
          </p>
          <p className="text-xs font-medium text-zinc-300">
            {project.role}
          </p>
        </div>
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-600">
            Year
          </p>
          <p className="text-xs font-medium text-zinc-300">
            {project.year}
          </p>
        </div>
      </div>
      <div className="flex gap-6">
        {project.live && (
          <a
            href={project.live}
            data-cursor
            data-cursor-text="VIEW"
            className="border-b border-zinc-600 pb-0.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:border-white"
          >
            Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            data-cursor
            data-cursor-text="CODE"
            className="border-b border-zinc-600 pb-0.5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-colors hover:border-white"
          >
            GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}

function ArrowLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M19 12H5m0 0l6-6m-6 6l6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}