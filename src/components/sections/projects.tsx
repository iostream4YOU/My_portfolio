"use client";
import Image from "next/image";
import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";

import SmoothScroll from "../smooth-scroll";
import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeading, SpotlightCard } from "../motion";

export const PROJECT_FILTERS: { label: string; ids: string[] | null }[] = [
  { label: "All", ids: null },
  { label: "AI & agents", ids: ["onyx", "interleave", "ghost-data", "buy-or-wait"] },
  { label: "Web & 3D", ids: ["sightline", "codingducks", "coderoom", "portfolio"] },
  { label: "Data & security", ids: ["blinkit", "chess-assist-teardown", "interleave"] },
];

const ProjectsSection = () => {
  const [filter, setFilter] = useState(0);
  const reduce = useReducedMotion();
  const ids = PROJECT_FILTERS[filter].ids;
  const shown = ids ? projects.filter((p) => ids.includes(p.id)) : projects;

  return (
    <section id="projects" className="relative z-10 max-w-7xl mx-auto md:min-h-[130vh] pb-24 px-4">
      <SectionHeading id="projects" kicker="Things I've built" className="mb-10">
        Projects
      </SectionHeading>

      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap justify-center gap-2 mb-12 font-sans"
      >
        {PROJECT_FILTERS.map((f, i) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={filter === i}
            onClick={() => setFilter(i)}
            className={cn(
              "relative rounded-full px-4 py-1.5 text-sm transition-colors border",
              filter === i
                ? "border-transparent text-black"
                : "border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white bg-white/90 dark:bg-neutral-950/85"
            )}
          >
            {filter === i && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 rounded-full bg-yellow-400"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{f.label}</span>
          </button>
        ))}
      </div>

      <motion.ul layout={!reduce} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, i) => (
            <motion.li
              key={project.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: reduce ? 0 : Math.min(i, 5) * 0.06 }}
              className={cn(
                "h-full",
                filter === 0 && project.id === "onyx" && "lg:col-span-2"
              )}
            >
              <ProjectCard project={project} wide={filter === 0 && project.id === "onyx"} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
};

const mainLink = (p: Project) => {
  if (p.live) return { href: p.live, label: p.liveLabel ?? (p.live === p.github ? "GitHub" : "Visit") };
  if (p.github) return { href: p.github, label: "GitHub" };
  return null;
};

const ProjectCard = ({ project, wide }: { project: Project; wide?: boolean }) => {
  const link = mainLink(project);
  return (
    <Modal>
      <ModalTrigger className="block w-full h-full p-0 text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
        <SpotlightCard
          className={cn(
            "h-full rounded-2xl border bg-white/95 dark:bg-neutral-950/90 transition-[transform,border-color,box-shadow] duration-300",
            "hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]",
            project.featured
              ? "border-yellow-400/40 hover:border-yellow-400/80"
              : "border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30"
          )}
        >
          <div className={cn("flex h-full flex-col", wide && "lg:flex-row")}>
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-t-2xl",
                wide && "lg:w-[62%] lg:rounded-l-2xl lg:rounded-tr-none lg:bg-[#0e0b20] lg:self-stretch"
              )}
              style={{ aspectRatio: "3/2" }}
            >
              <Image
                className={cn(
                  "transition-transform duration-500 group-hover:scale-[1.04]",
                  wide ? "object-cover lg:object-contain" : "object-cover"
                )}
                src={project.src}
                alt={`${project.title} cover`}
                fill
                sizes={wide ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
                priority={project.id === "onyx"}
              />
              {project.badge && (
                <span className="absolute top-3 left-3 rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-semibold text-black font-sans shadow">
                  {project.badge}
                </span>
              )}
            </div>
            <div className={cn("flex flex-1 flex-col p-5 font-sans", wide && "lg:p-8 lg:justify-center")}>
              <div className="flex items-center justify-between gap-3 text-xs text-neutral-500">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3 className={cn("mt-2 font-bold text-xl text-neutral-900 dark:text-white", wide && "lg:text-3xl")}>
                {project.title}
              </h3>
              <p className={cn("mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed", wide && "lg:text-base")}>
                {project.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech">
                {project.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] px-2 py-0.5 text-[11px] text-neutral-700 dark:text-neutral-300"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm font-medium text-yellow-700 dark:text-yellow-400">
                Read the case study
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </div>
          </div>
        </SpotlightCard>
      </ModalTrigger>
      <ModalBody label={project.title} className="md:max-w-4xl md:max-h-[80%] overflow-auto">
        <SmoothScroll isInsideModal={true}>
          <ModalContent>
            <ProjectContents project={project} />
          </ModalContent>
        </SmoothScroll>
        <ModalFooter className="gap-4">
          <ModalClose className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28">
            Close
          </ModalClose>
          {link && (
            <Link
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 bg-black text-white dark:bg-white dark:text-black text-sm px-3 py-1 rounded-md border border-black min-w-28"
            >
              {link.label}
              <ArrowUpRight className="w-4 h-4" aria-hidden />
            </Link>
          )}
        </ModalFooter>
      </ModalBody>
    </Modal>
  );
};
export default ProjectsSection;

const ProjectContents = ({ project }: { project: Project }) => {
  return (
    <>
      <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
        {project.title}
      </h4>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        {project.skills.frontend?.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              {project.skills.backend?.length > 0 ? "Frontend" : "Stack"}
            </p>
            <FloatingDock items={project.skills.frontend} />
          </div>
        )}
        {project.skills.backend?.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              {project.skills.frontend?.length > 0 ? "Backend" : "Stack"}
            </p>
            <FloatingDock items={project.skills.backend} />
          </div>
        )}
      </div>
      {project.content}
    </>
  );
};
