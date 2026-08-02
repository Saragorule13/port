"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import TechnicalGrid from "@/components/ui/TechnicalGrid";

const categories = [
  {
    label: "Frontend Experiences",
    items: [
      { name: "React", description: "Building dynamic component-driven interfaces." },
      { name: "Next.js", description: "Creating performant full-stack web applications." },
      { name: "Tailwind CSS", description: "Rapidly styling responsive utility-first layouts." },
      { name: "Framer Motion", description: "Crafting fluid and immersive user experiences." },
      { name: "TypeScript", description: "Writing type-safe scalable JavaScript codebases." },
      { name: "JavaScript", description: "Core language for interactive web applications." },
      { name: "HTML5", description: "Semantic markup for accessible web content." },
      { name: "CSS3", description: "Modern styling with flexbox, grid, and animations." },
    ],
  },
  {
    label: "Backend Systems",
    items: [
      { name: "Node.js", description: "Server-side JavaScript runtime for scalable APIs." },
      { name: "Express.js", description: "Minimalist web framework for Node.js applications." },
      { name: "REST APIs", description: "Designing resource-oriented API endpoints." },
    ],
  },
  {
    label: "AI & Intelligent Applications",
    items: [
      { name: "Python", description: "Versatile language for AI and data processing." },
      { name: "Ollama", description: "Running large language models locally." },
      { name: "Langflow", description: "Visual framework for building LLM-powered apps." },
      { name: "LLMs", description: "Integrating and fine-tuning large language models." },
      { name: "Scikit-learn", description: "Machine learning modeling and data analysis." },
      { name: "NumPy", description: "Numerical computing and array operations." },
      { name: "Pandas", description: "Data manipulation and structured analysis." },
    ],
  },
  {
    label: "Data & Persistence",
    items: [
      { name: "MongoDB", description: "NoSQL document database for flexible schemas." },
      { name: "PostgreSQL", description: "Relational database with advanced querying." },
      { name: "MySQL", description: "Robust open-source relational database." },
    ],
  },
  {
    label: "Developer Toolkit",
    items: [
      { name: "Docker", description: "Containerizing applications for consistent deployment." },
      { name: "Git", description: "Version control and collaborative development." },
      { name: "GitHub", description: "Platform for hosting and reviewing code." },
      { name: "Linux", description: "Command-line environment and server administration." },
      { name: "Postman", description: "API testing and documentation tool." },
      { name: "VS Code", description: "Lightweight editor with rich extension ecosystem." },
      { name: "Figma", description: "Collaborative design and prototyping tool." },
    ],
  },
];

const categoryVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { delay: 0.15 + i * 0.1, staggerChildren: 0.04 },
  }),
};

const pillVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0, 1] as const },
  },
};

export default function TechStack() {
  const [hoveredIndex, setHoveredIndex] = useState<{
    cat: number;
    item: number;
  } | null>(null);

  return (
    <section className="relative bg-white px-6 py-32 md:px-10 lg:px-14 lg:py-48 overflow-hidden">
      <TechnicalGrid />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
          className="block mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400"
        >
          Tools &amp; Technologies
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0, 1] }}
          className="mb-20 text-5xl font-black tracking-tight md:text-6xl lg:text-7xl"
        >
          What I
          <br />
          Build With
        </motion.h2>

        <div className="grid gap-16 md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.label}
              custom={catIdx}
              variants={categoryVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className={catIdx === categories.length - 1 && categories.length % 2 !== 0 ? "md:col-span-2" : ""}
            >
              <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">
                {cat.label}
              </h3>

              <div className="flex flex-wrap gap-3">
                {cat.items.map((item, itemIdx) => {
                  const isHovered =
                    hoveredIndex?.cat === catIdx && hoveredIndex?.item === itemIdx;

                  return (
                    <motion.div
                      key={item.name}
                      variants={pillVariants}
                      data-cursor
                      className="relative"
                      onMouseEnter={() =>
                        setHoveredIndex({ cat: catIdx, item: itemIdx })
                      }
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <motion.span
                        animate={{
                          scale: isHovered ? 1.04 : 1,
                          y: isHovered ? -2 : 0,
                        }}
                        transition={{ duration: 0.25, ease: [0.25, 0.1, 0, 1] }}
                        className={`inline-block rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 ${
                          isHovered
                            ? "border-black bg-black text-white"
                            : "border-zinc-300 text-zinc-700"
                        }`}
                      >
                        {item.name}
                      </motion.span>

                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{
                          opacity: isHovered ? 1 : 0,
                          y: isHovered ? 0 : 4,
                        }}
                        transition={{ duration: 0.2, ease: [0.25, 0.1, 0, 1] }}
                        className="absolute left-0 top-full mt-2 w-56 text-[11px] leading-snug text-zinc-400 pointer-events-none"
                      >
                        {item.description}
                      </motion.p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
