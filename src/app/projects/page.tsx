import type { Metadata } from "next";
import ProjectsSection from "@/components/sections/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "ONYX (on-device AI for macOS), Interleave (an execution-verified LLM eval for PostgreSQL), Top 5 and Top 10 HackerRank Orchestrate agents, Sightline (real-time 3D ticketing) and more, with live demos and measured results.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main" className="pt-16 min-h-screen">
      <ProjectsSection />
    </main>
  );
}
