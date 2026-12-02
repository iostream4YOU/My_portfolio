import Link from "next/link";
import React from "react";
import { ArrowUpRight, Award, BadgeCheck, Briefcase, GraduationCap, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUp, FadeUp, SectionHeading, SpotlightCard } from "@/components/motion";

// Source of truth: the resume (Rishikesh_Akkalwar_Resume.pdf, Nov 2026) and the
// VeePhoenix experience letter (7 Mar 2025 – 31 May 2026).
const WORK = {
  role: "Software & Product Developer",
  company: "VeePhoenix Compliance Pvt. Ltd.",
  dates: "Mar 2025 – May 2026",
  duration: "1 yr 3 mos",
  meta: "Remote · US healthcare client (HIPAA)",
  highlight: "Earned a pre-placement offer",
  points: [
    <>
      Built a <b>Medicare billing rules engine</b> that validates ICD-10, CPT, episode and service dates and
      fuzzy-matches order PDFs. In a 4-agency pilot it flagged <b>482 of 1,255 lines (38%)</b> for rework, each
      with a fix.
    </>,
    <>
      <b>Sole developer of an RPA audit platform</b>: a FastAPI + Firestore service with <b>11 REST endpoints</b>{" "}
      that ingests bot runs through API-key-protected bulk APIs and reconciles signed and unsigned orders across{" "}
      <b>157 agencies</b> and <b>9 EHR systems</b>.
    </>,
    <>
      Shipped its React/Vite dashboard and <b>Docker CI/CD on GitHub Actions</b> (images to GHCR), plus a nightly
      batch audit, Prometheus monitoring, health checks, retries and daily email and webhook alerts.
    </>,
    <>
      <b>Sole developer of MediSync</b>, a ~8,000-line EHR pipeline with Selenium extraction, schema checks,
      JWT-authenticated idempotent upserts and cached NPI lookups.
    </>,
  ],
  stack: ["Python", "FastAPI", "Firestore", "React", "Vite", "Docker", "GitHub Actions", "Selenium", "Prometheus"],
};

const STATS = [
  { value: "482", label: "billing lines flagged for rework in the pilot" },
  { value: "157", label: "agencies reconciled by the audit platform" },
  { value: "11", label: "REST endpoints, built solo" },
  { value: "8,000", label: "lines in the MediSync EHR pipeline" },
];

const EDUCATION = [
  {
    title: "B.Tech, Computer Science and Engineering (AI & ML)",
    place: "Woxsen University, Hyderabad",
    dates: "2022 – 2026",
    detail: "CGPA 3.2/4 (80%) · Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering",
  },
  {
    title: "Class XII (HSC), Science",
    place: "Decent Junior College, Nagpur · Maharashtra State Board",
    dates: "2022",
    detail: "91.33%",
  },
];

type Cert = { name: string; issuer: string; year: string; href?: string; featured?: boolean; note?: string };
const CERTS: Cert[] = [
  {
    name: "Oracle Certified Foundations Associate, Agentic AI",
    issuer: "Oracle",
    year: "2026",
    href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=30a0c07b80e8b751136d5da433296094fd20bef3ff5555199dd867e4bbdc1658",
    featured: true,
    note: "Proctored exam 1Z0-1157-26 · scored 98% · valid to Nov 2028",
  },
  {
    name: "Building AI Agents and Agentic Workflows (Specialization)",
    issuer: "IBM · Coursera",
    year: "2026",
    href: "https://coursera.org/verify/specialization/0W6JNH7IZT49",
    featured: true,
    note: "LangChain, LangGraph, CrewAI, AutoGen, BeeAI",
  },
  {
    name: "Academy Accreditation: Generative AI Fundamentals",
    issuer: "Databricks",
    year: "2026",
    href: "https://credentials.databricks.com/4e63719e-919e-49ae-8aa4-55ca230f9894",
    featured: true,
  },
  {
    name: "Software Engineer (Role Certification)",
    issuer: "HackerRank",
    year: "2026",
    href: "https://www.hackerrank.com/certificates/bf40883b7448",
    featured: true,
  },
  { name: "SQL (Advanced)", issuer: "HackerRank", year: "2025", href: "https://www.hackerrank.com/certificates/54a4d0f67224", featured: true },
  { name: "Python Essentials 1", issuer: "Cisco Networking Academy", year: "2026" },
  { name: "Introduction to TensorFlow for AI, ML and DL", issuer: "DeepLearning.AI · Coursera", year: "2024", href: "https://coursera.org/verify/RSWCQ28G8AXE" },
  { name: "Deep Learning & Neural Networks with Keras", issuer: "IBM · Coursera", year: "2024", href: "https://coursera.org/verify/WPSDMTYRSNCD" },
  { name: "REST API (Intermediate)", issuer: "HackerRank", year: "2025", href: "https://www.hackerrank.com/certificates/aadc5219ad9e" },
  { name: "JavaScript (Intermediate)", issuer: "HackerRank", year: "2025", href: "https://www.hackerrank.com/certificates/652877ae338e" },
  { name: "Software Engineer Intern", issuer: "HackerRank", year: "2025", href: "https://www.hackerrank.com/certificates/821af693da61" },
  { name: "Python (Basic)", issuer: "HackerRank", year: "2026", href: "https://www.hackerrank.com/certificates/36c32175c0c3" },
  { name: "Problem Solving (Basic)", issuer: "HackerRank", year: "2025", href: "https://www.hackerrank.com/certificates/3e689583ebd8" },
  { name: "Operating Systems Fundamentals", issuer: "Akamai · Coursera", year: "2024", href: "https://coursera.org/verify/H3QS2VRQQSKX" },
  { name: "Introduction to Web Development", issuer: "UC Davis · Coursera", year: "2025", href: "https://coursera.org/verify/7BPN8REIUN5Y" },
  { name: "Object Oriented Programming in Java", issuer: "UC San Diego · Coursera", year: "2023", href: "https://coursera.org/verify/SALJ65DW2FBP" },
  { name: "Data Structures", issuer: "UC San Diego · Coursera", year: "2023", href: "https://coursera.org/verify/FCN6Z4ZSX369" },
];

const ACHIEVEMENTS: { title: string; detail: string; href?: string }[] = [
  {
    title: "Top 5 · HackerRank Orchestrate 2026 (October)",
    detail: "Ghost Data Still Exists, a deterministic deletion-audit agent: 32/32 cases correct, 0.994 precision.",
  },
  {
    title: "Top 10 · HackerRank Orchestrate 2026 (September)",
    detail: "Buy or Wait?, a payment-planning agent built in 24 hours: 24/25 on status, 25/25 on payment method.",
    href: "https://github.com/iostream4YOU/hackerrank-orchestrate-buy-or-wait",
  },
  {
    title: "1,124 LeetCode problems solved",
    detail: "231 Hard · global rank 24,666.",
    href: "https://leetcode.com/u/rishiakki2003/",
  },
  {
    title: "Top 50 · Tata Crucible Campus Quiz 2023",
    detail: "Plus two years on the Woxsen Student Council and the Codex coding club.",
  },
];

const Panel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <SpotlightCard
    className={cn(
      "rounded-2xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-neutral-950/85 p-6 md:p-8",
      className
    )}
  >
    {children}
  </SpotlightCard>
);

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative z-10 max-w-6xl mx-auto px-4 pb-24 font-sans">
      <SectionHeading id="experience" kicker="Where I've shipped">
        Experience
      </SectionHeading>

      <div className="relative md:pl-10">
        {/* timeline rail */}
        <div
          aria-hidden
          className="hidden md:block absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-yellow-400/80 via-yellow-400/20 to-transparent"
        />
        <FadeUp className="relative">
          <span
            aria-hidden
            className="hidden md:flex absolute -left-10 top-8 h-6 w-6 items-center justify-center rounded-full border border-yellow-400/60 bg-black"
          >
            <span className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse" />
          </span>
          <Panel className="mb-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <Briefcase className="w-7 h-7 shrink-0 mt-1 text-yellow-400" aria-hidden />
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">{WORK.role}</h3>
                  <p className="text-neutral-700 dark:text-neutral-300">{WORK.company}</p>
                  <p className="text-sm text-neutral-500 mt-1">{WORK.meta}</p>
                </div>
              </div>
              <div className="md:text-right shrink-0 pl-11 md:pl-0">
                <p className="font-semibold">{WORK.dates}</p>
                <p className="text-sm text-neutral-500">{WORK.duration}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-yellow-400/50 bg-yellow-400/10 px-3 py-1 text-xs text-yellow-700 dark:text-yellow-300">
                  <Award className="w-3.5 h-3.5" aria-hidden /> {WORK.highlight}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-xl border border-black/10 dark:border-white/10 p-3 md:p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <CountUp value={s.value} className="block text-2xl md:text-3xl font-bold text-yellow-600 dark:text-yellow-400" />
                    <span className="block text-xs md:text-sm text-neutral-500 mt-1 leading-snug">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-3 list-disc pl-6 text-neutral-700 dark:text-neutral-300 [&_b]:font-semibold [&_b]:text-neutral-900 dark:[&_b]:text-white">
              {WORK.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2 mt-6" aria-label="Tech stack">
              {WORK.stack.map((s) => (
                <li key={s} className="text-xs rounded-full border border-black/10 dark:border-white/15 px-3 py-1">
                  {s}
                </li>
              ))}
            </ul>
          </Panel>
        </FadeUp>

        {EDUCATION.map((e, i) => (
          <FadeUp key={e.title} className="relative" delay={0.05 * (i + 1)}>
            <span
              aria-hidden
              className="hidden md:block absolute -left-[34px] top-9 h-3 w-3 rounded-full border border-white/40 bg-neutral-700"
            />
            <Panel className="mb-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div className="flex items-start gap-4">
                  <GraduationCap className="w-7 h-7 shrink-0 mt-1 text-yellow-400" aria-hidden />
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">{e.title}</h3>
                    <p className="text-neutral-700 dark:text-neutral-300">{e.place}</p>
                    <p className="text-sm text-neutral-500 mt-1">{e.detail}</p>
                  </div>
                </div>
                <p className="font-semibold shrink-0 pl-11 md:pl-0">{e.dates}</p>
              </div>
            </Panel>
          </FadeUp>
        ))}
      </div>

      <SectionHeading anchor id="achievements" kicker="Ranked and measured" className="mt-10">
        Achievements
      </SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {ACHIEVEMENTS.map((a, i) => {
          const body = (
            <Panel className="h-full !p-5 md:!p-6">
              <div className="flex items-start gap-3">
                <Trophy className="w-6 h-6 shrink-0 text-yellow-400 mt-0.5" aria-hidden />
                <div className="flex-1">
                  <p className="font-semibold leading-snug">{a.title}</p>
                  <p className="text-sm text-neutral-500 mt-1">{a.detail}</p>
                </div>
                {a.href && <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-current" aria-hidden />}
              </div>
            </Panel>
          );
          return (
            <FadeUp key={a.title} delay={0.05 * i} className="h-full">
              {a.href ? (
                <Link href={a.href} target="_blank" rel="noopener noreferrer" className="block h-full rounded-2xl">
                  {body}
                </Link>
              ) : (
                body
              )}
            </FadeUp>
          );
        })}
      </div>

      <SectionHeading anchor id="certifications" kicker="Verifiable" className="mt-10">
        Certifications
      </SectionHeading>
      <p className="text-center text-neutral-500 -mt-8 mb-10 text-sm">
        Each linked card opens its verification page.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {CERTS.map((c, i) => {
          const inner = (
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold leading-snug">{c.name}</p>
                <p className="text-sm text-neutral-500 mt-1">
                  {c.issuer} · {c.year}
                </p>
                {c.note && <p className="text-xs text-yellow-700 dark:text-yellow-500/90 mt-1">{c.note}</p>}
              </div>
              {c.href ? (
                <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-current transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              ) : (
                <BadgeCheck className="w-4 h-4 shrink-0 text-neutral-400" aria-hidden />
              )}
            </div>
          );
          const cls = cn(
            "group block h-full rounded-xl border p-4 transition-[border-color,box-shadow] bg-white/90 dark:bg-neutral-950/85",
            c.featured
              ? "border-yellow-400/50 hover:border-yellow-400 hover:shadow-[0_0_30px_-10px_rgba(250,204,21,0.5)]"
              : "border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30"
          );
          return (
            <FadeUp key={c.name} delay={Math.min(i, 8) * 0.03} className="h-full">
              {c.href ? (
                <Link href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                  <span className="sr-only"> (opens verification page in a new tab)</span>
                </Link>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceSection;
