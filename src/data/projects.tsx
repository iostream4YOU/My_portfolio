import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import ProjectVideo from "@/components/project-video";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiBabel,
  SiChakraui,
  SiFastapi,
  SiGooglechrome,
  SiGooglegemini,
  SiMicrosoftexcel,
  SiPandas,
  SiPowerbi,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiWebgl,
  SiOpengl,
  SiHtml5,
  SiVercel,
  SiThemoviedatabase,
  SiSwift,
  SiApple,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({
  live,
  repo,
  liveLabel = "Visit Website",
  note,
}: {
  live?: string;
  repo?: string;
  liveLabel?: string;
  note?: string;
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            {liveLabel}
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {note && (
        <p className="text-sm text-neutral-500 font-mono">{note}</p>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            {live === repo ? liveLabel : "GitHub"}
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  pythonLang: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  fastapi: {
    title: "FastAPI",
    bg: "black",
    fg: "white",
    icon: <SiFastapi />,
  },
  gemini: {
    title: "Gemini API",
    bg: "black",
    fg: "white",
    icon: <SiGooglegemini />,
  },
  pandas: {
    title: "Pandas",
    bg: "black",
    fg: "white",
    icon: <SiPandas />,
  },
  powerbi: {
    title: "Power BI",
    bg: "black",
    fg: "white",
    icon: <SiPowerbi />,
  },
  excel: {
    title: "Excel",
    bg: "black",
    fg: "white",
    icon: <SiMicrosoftexcel />,
  },
  babel: {
    title: "Babel AST",
    bg: "black",
    fg: "white",
    icon: <SiBabel />,
  },
  chrome: {
    title: "Chrome DevTools Protocol",
    bg: "black",
    fg: "white",
    icon: <SiGooglechrome />,
  },
  threejs: {
    title: "Three.js",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  webgl: {
    title: "WebGL",
    bg: "black",
    fg: "white",
    icon: <SiWebgl />,
  },
  glsl: {
    title: "GLSL shaders",
    bg: "black",
    fg: "white",
    icon: <SiOpengl />,
  },
  html: {
    title: "HTML / ES modules",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  vercel: {
    title: "Vercel Functions",
    bg: "black",
    fg: "white",
    icon: <SiVercel />,
  },
  swift: {
    title: "Swift / SwiftUI",
    bg: "black",
    fg: "white",
    icon: <SiSwift />,
  },
  mlx: {
    title: "MLX on Apple silicon",
    bg: "black",
    fg: "white",
    icon: <SiApple />,
  },
  qwen: {
    title: "Qwen3-4B (4-bit)",
    bg: "black",
    fg: "white",
    icon: (
      <span className="text-base font-bold">Q3</span>
    ),
  },
  speech: {
    title: "Parakeet ASR + Kokoro TTS",
    bg: "black",
    fg: "white",
    icon: (
      <span className="text-base font-bold">ASR</span>
    ),
  },
  ocr: {
    title: "Tesseract OCR + pdftotext",
    bg: "black",
    fg: "white",
    icon: (
      <span className="text-base font-bold">OCR</span>
    ),
  },
  tmdb: {
    title: "TMDB API",
    bg: "black",
    fg: "white",
    icon: <SiThemoviedatabase />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  /** One line shown on the card. */
  summary: string;
  /** Short tech labels shown on the card. */
  tags: string[];
  year: string;
  featured?: boolean;
  /** Shown on the card when the project placed in a competition. */
  badge?: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
  /** Label for the main link in the modal footer. */
  liveLabel?: string;
};
const projects: Project[] = [
  {
    id: "onyx",
    category: "On-device AI · macOS",
    title: "ONYX",
    summary:
      "A private voice assistant in the MacBook notch. LLM, speech and voice run 100% on-device.",
    tags: ["Python", "Swift", "SwiftUI", "MLX", "Qwen3-4B", "LoRA"],
    year: "2026",
    featured: true,
    badge: "New · v1.0",
    src: "/assets/projects-screenshots/onyx/cover.png",
    screenshots: ["cover.png", "states.png"],
    live: "https://github.com/iostream4YOU/onyx/releases/latest",
    liveLabel: "Get v1.0",
    github: "https://github.com/iostream4YOU/onyx",
    skills: {
      frontend: [PROJECT_SKILLS.swift],
      backend: [
        PROJECT_SKILLS.pythonLang,
        PROJECT_SKILLS.mlx,
        PROJECT_SKILLS.qwen,
        PROJECT_SKILLS.speech,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Offline. Native. Yours.
          </TypographyP>
          <TypographyP className="font-mono">
            ONYX turns the black notch at the top of a MacBook into an assistant
            you can talk to. Hold a key and speak, or click the notch and type:
            it opens apps, searches the web, plays songs, sets alarms, changes
            volume and brightness, reads your screen and your PDFs, types for
            you, and asks before doing anything risky. A language model
            (Qwen3-4B on MLX), speech recognition (NVIDIA Parakeet), a natural
            voice (Kokoro) and Apple&apos;s Vision framework all run on the Mac.
            Nothing you say leaves it, and there&apos;s no account or server.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} liveLabel="Download v1.0" />
          <ProjectVideo
            mp4={`${BASE_PATH}/onyx/demo.mp4`}
            webm={`${BASE_PATH}/onyx/demo.webm`}
            poster={`${BASE_PATH}/onyx/demo-poster.jpg`}
            label="ONYX demo: live captions appear in the notch while the user talks, then an instant result"
          />
          <TypographyH3 className="my-4 mt-8">Instant when it can be</TypographyH3>
          <p className="font-mono mb-2">
            Everyday commands never wait for the model. A small grammar turns
            &quot;open Brave and search the Avengers trailer on YouTube&quot; or
            &quot;brightness up by 2, then max it out&quot; into tool calls in
            under a millisecond, and the result is on screen about 50 ms after
            you stop talking. Everything else goes to the on-device model, which
            can use 57 tools.
          </p>
          <SlideShow images={[`${BASE_PATH}/onyx/states.png`]} />
          <TypographyH3 className="my-4 mt-8">Fast on an 8 GB Mac</TypographyH3>
          <p className="font-mono mb-2">
            An on-disk KV cache reuses about 98% of prompt tokens, cutting cold
            start from 27.6 s to 1.1 s. The model loads on demand (it starts
            while you&apos;re still talking) and unloads when idle, so the
            engine idles at 37 MB instead of 3.4 GB. Parakeet transcribes 1.5 s
            of speech in 53 ms, and the first token arrives in 329 ms (p50).
          </p>
          <TypographyH3 className="my-4 mt-8">Safe, and it learns</TypographyH3>
          <p className="font-mono mb-2">
            Risky actions ask first, text from files and web pages can&apos;t
            take control (it contained 4 of 4 prompt-injection attacks), and
            changes can be undone even after a restart. ONYX can also fine-tune
            itself with LoRA on your Mac and adopts the result only if it scores
            better on tasks it never trained on: hard tasks went from 14 to 17
            of 20. It scores 57/57 on a 57-task benchmark I wrote.
          </p>
          <TypographyH3 className="my-4 mt-8">By the numbers</TypographyH3>
          <p className="font-mono mb-2">
            ~15K lines across a Python engine and a Swift/SwiftUI notch app, 191
            unit tests, CI on GitHub Actions, MIT licence. v1.0 shipped on 29
            November 2026 with a one-command installer.
          </p>
        </div>
      );
    },
  },
  {
    id: "sightline",
    category: "Real-time 3D · Ticketing",
    title: "Sightline",
    summary:
      "Real-time 3D ticketing: fly into the venue, pick your seat and see its view before you book.",
    tags: ["three.js", "WebGL", "GLSL", "Vercel Functions"],
    year: "2026",
    featured: true,
    liveLabel: "Open the live site",
    src: "/assets/projects-screenshots/sightline/cover.png",
    screenshots: ["cover.png"],
    live: "https://sightline3d.vercel.app/",
    github: "https://github.com/iostream4YOU/sightline",
    skills: {
      frontend: [
        PROJECT_SKILLS.threejs,
        PROJECT_SKILLS.webgl,
        PROJECT_SKILLS.glsl,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.html,
      ],
      backend: [PROJECT_SKILLS.vercel, PROJECT_SKILLS.node, PROJECT_SKILLS.tmdb],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            See the view from your exact seat before you book
          </TypographyP>
          <TypographyP className="font-mono">
            Every stadium and cinema is designed around sightlines, the line of
            sight from each seat to the stage. Sightline renders yours: you fly
            into a live 3D venue, pick a stand, block, row and seat, and the
            ticket shows the real view from that seat. Movies, concerts and
            football, all in the browser with no build step, priced in ₹.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} liveLabel="Open the live site" />
          <TypographyH3 className="my-4 mt-8">One shot from the sky to your seat</TypographyH3>
          <p className="font-mono mb-2">
            A stadium written entirely in code: a three-tier bowl, 48,000
            individually bookable seats drawn as instanced meshes, skyboxes, a
            membrane roof and a park around it. Hover a stand and it lights up
            with its price; one click flies the camera down to it in a single
            continuous move, with no cuts.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/sightline/stadium-overview.jpg`,
              `${BASE_PATH}/sightline/stadium-block.jpg`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">The ticket shows your view</TypographyH3>
          <p className="font-mono mb-2">
            Pick a seat and the seats around it go grey one by one. The ticket&apos;s
            &quot;Your view&quot; photo is rendered live from that seat&apos;s eye
            position. Upgrade to a skybox and pick a leather armchair to see the
            pitch from the box.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/sightline/stadium-ticket.jpg`,
              `${BASE_PATH}/sightline/skybox.jpg`,
              `${BASE_PATH}/sightline/skybox-view.jpg`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Concert mode: book the barricade</TypographyH3>
          <p className="font-mono mb-2">
            The pitch becomes a show floor in front of an animated LED stage,
            split into barricaded zones on each side. The closer to the stage,
            the higher the price: Front Barricade, Fan Pit, Floor and Back Floor.
            Each zone shows the view from where you&apos;d stand.
          </p>
          <SlideShow images={[`${BASE_PATH}/sightline/concert-floor.jpg`]} />
          <TypographyH3 className="my-4 mt-8">A cinema you can walk into</TypographyH3>
          <p className="font-mono mb-2">
            Three hall types (Multiplex, Giant Screen, Gold Lounge) with
            Classic, Prime and Recliner sections. It books seats side by side,
            and the recliners actually recline when you hover them. A GLSL
            trailer on the screen lights the whole auditorium, and lightning in
            the film flashes the room. Live films, posters and Indian
            certificates come from the TMDB API through a serverless proxy, so
            the key never reaches the browser.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/sightline/cinema-picker.jpg`,
              `${BASE_PATH}/sightline/cinema-seats.jpg`,
              `${BASE_PATH}/sightline/cinema-ticket.jpg`,
              `${BASE_PATH}/sightline/cinema-recliners.jpg`,
              `${BASE_PATH}/sightline/cinema-view.jpg`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Built to stay smooth</TypographyH3>
          <p className="font-mono mb-2">
            Frustum-culled seat chunks, a high-detail level of detail only near
            the camera, shadows re-rendered only when the view changes, and a
            GPU benchmark behind the loader that picks the best quality that
            holds 60fps. Image-based lighting from an HDRI sky, scanned leather
            and concrete, and sun shadows that follow the camera.
          </p>
          <SlideShow images={[`${BASE_PATH}/sightline/landing.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "interleave",
    category: "LLM evaluation · PostgreSQL",
    title: "Interleave",
    summary:
      "An eval that grades 9 AI models on PostgreSQL concurrency, with every answer verified on a real database.",
    tags: ["Python", "PostgreSQL 16", "LLM eval", "pytest"],
    year: "2026",
    featured: true,
    badge: "micro1 hackathon",
    src: "/assets/projects-screenshots/interleave/cover.png",
    screenshots: ["cover.png"],
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.pythonLang, PROJECT_SKILLS.postgres],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Can AI models reason about PostgreSQL concurrency?
          </TypographyP>
          <TypographyP className="font-mono">
            AI assistants write job queues, wallet debits and upserts every day,
            and whether that code is correct depends on what PostgreSQL does when
            two transactions interleave. Interleave tests exactly that: MVCC
            snapshots, isolation levels, row locks, EvalPlanQual re-checks, SSI
            and deadlocks, across 13 tasks and 26 interleaved schedules.
          </TypographyP>
          <ProjectsLinks note="Built for the micro1 hackathon, Nov 2026. Repository is private; happy to walk you through it." />
          <TypographyH3 className="my-4 mt-8">No answer written by hand</TypographyH3>
          <p className="font-mono mb-2">
            Every expected answer comes from running the schedule on a real
            PostgreSQL 16 server three times; ground truth is written only if all
            three traces match. Grading is deterministic code with no LLM judge,
            and it rejected all 297 deliberately mutated wrong answers.
          </p>
          <TypographyH3 className="my-4 mt-8">What it found</TypographyH3>
          <p className="font-mono mb-2">
            351 graded responses from 9 models. Frontier models score 100% on the
            textbook tasks, yet fail two behaviours documented in the PostgreSQL
            manual in 3 of 3 runs. Leading open-weight models score 43–47%.
          </p>
          <SlideShow images={[`${BASE_PATH}/interleave/cover.png`]} />
        </div>
      );
    },
  },
  {
    id: "ghost-data",
    category: "AI agent · Data privacy",
    title: "Ghost Data Still Exists",
    summary:
      "A deletion-audit agent that checks whether personal data was really deleted. Top 5 at HackerRank Orchestrate.",
    tags: ["Python", "Tesseract OCR", "pdftotext", "pytest"],
    year: "2026",
    badge: "Top 5 · Orchestrate",
    src: "/assets/projects-screenshots/ghostdata/cover.png",
    screenshots: ["cover.png"],
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.pythonLang, PROJECT_SKILLS.ocr],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            &quot;Deletion complete&quot; isn&apos;t always true
          </TypographyP>
          <TypographyP className="font-mono">
            My HackerRank Orchestrate entry for October 2026, ranked in the Top 5.
            A deletion workflow can report Complete while data still sits in
            databases, logs, support attachments, exports, search indexes and
            backups, or gets restored by a sync. The agent decides whether
            deletion was actually requested, returns COMPLETE, INCOMPLETE or
            NOT_APPLICABLE, and writes the ordered steps to finish the job safely.
          </TypographyP>
          <ProjectsLinks note="Repository is private; happy to walk you through it." />
          <TypographyH3 className="my-4 mt-8">Deterministic by design</TypographyH3>
          <p className="font-mono mb-2">
            No model calls and no keys: it parsed all 94 evidence files (PDFs,
            scans and logs, read with Tesseract OCR and pdftotext) into 2,934
            observations for 518 requests. 32 of 32 sample cases were correct,
            with 0.994 step precision and 59 of 59 citations accurate.
          </p>
          <SlideShow images={[`${BASE_PATH}/ghostdata/cover.png`]} />
        </div>
      );
    },
  },
  {
    id: "blinkit",
    category: "Live data dashboard",
    title: "Blinkit Sales Analytics",
    summary:
      "My Power BI analysis of 8,523 grocery items, rebuilt as a live dashboard with filters.",
    tags: ["Power BI", "Excel", "Next.js"],
    year: "2025",
    liveLabel: "Open the dashboard",
    src: "/assets/projects-screenshots/blinkit/cover.png",
    screenshots: ["cover.png", "powerbi.png"],
    live: "/projects/blinkit",
    github: "https://github.com/iostream4YOU/Blinkit-Data-Analysis-By-Using-Power-BI",
    skills: {
      frontend: [PROJECT_SKILLS.powerbi, PROJECT_SKILLS.excel, PROJECT_SKILLS.next],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            8,523 grocery items, one dashboard you can actually play with
          </TypographyP>
          <TypographyP className="font-mono">
            I analysed Blinkit&apos;s grocery sales data in Power BI: total and
            average sales, ratings, fat content, item categories, outlet size,
            outlet tier and establishment year. The finding: Tier 3, medium-size
            outlets are the most profitable, and fruits, vegetables and snacks
            sell the most.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} liveLabel="Open live dashboard" />
          <TypographyH3 className="my-4 mt-8">Try it live</TypographyH3>
          <p className="font-mono mb-2">
            The live version runs on this site: pick an outlet tier, size,
            item type or fat content and every KPI and chart recalculates across
            all 8,523 rows, like slicers in Power BI.
          </p>
          <SlideShow images={[`${BASE_PATH}/blinkit/cover.png`]} />
          <TypographyH3 className="my-4 mt-8">The original Power BI report</TypographyH3>
          <SlideShow images={[`${BASE_PATH}/blinkit/powerbi.png`]} />
        </div>
      );
    },
  },
  {
    id: "buy-or-wait",
    category: "AI agent · Hackathon",
    title: "Buy or Wait?",
    summary:
      "An LLM payment-planning agent built in 24 hours. Top 10 at HackerRank Orchestrate.",
    tags: ["Python", "Gemini API", "OCR", "JSON Schema"],
    year: "2026",
    badge: "Top 10 · Orchestrate",
    liveLabel: "Read the solution",
    src: "/assets/projects-screenshots/buyorwait/cover.png",
    screenshots: ["cover.png"],
    live: "https://github.com/iostream4YOU/hackerrank-orchestrate-buy-or-wait",
    github: "https://github.com/iostream4YOU/hackerrank-orchestrate-buy-or-wait",
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.pythonLang, PROJECT_SKILLS.gemini],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Should this user pay now, or wait? Built in 24 hours.
          </TypographyP>
          <TypographyP className="font-mono">
            My HackerRank Orchestrate entry for September 2026, ranked in the
            Top 10. LLMs read untrusted messages
            and bill images and turn them into JSON-schema facts. A
            deterministic engine then simulates 86 days of cash flow for 250
            requests in 5 currencies and decides whether each payment is safe.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} liveLabel="Read the solution" />
          <TypographyH3 className="my-4 mt-8">Built not to be fooled</TypographyH3>
          <p className="font-mono mb-2">
            Every model reading is cross-checked by a rule parser or on-device
            OCR. A planted scam instruction inside the data changed no output.
          </p>
          <TypographyH3 className="my-4 mt-8">Measured, not guessed</TypographyH3>
          <p className="font-mono mb-2">
            An evaluation harness with split-half overfitting checks: 24/25 on
            status and 25/25 on payment method, using just 10 batched model
            calls for all 250 requests.
          </p>
          <SlideShow images={[`${BASE_PATH}/buyorwait/cover.png`]} />
        </div>
      );
    },
  },
  {
    id: "codingducks",
    category: "Coding platform",
    title: "Coding Ducks",
    summary:
      "A coding practice platform with problems, UI battles, contests and a code playground.",
    tags: ["Next.js", "TypeScript", "Express", "PostgreSQL"],
    year: "2025",
    src: "/assets/projects-screenshots/codingducks/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.chakra,
        PROJECT_SKILLS.reactQuery,
        PROJECT_SKILLS.firebase,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.prisma,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.sockerio,
      ],
    },
    live: "https://codingducksbyrishi.vercel.app/",
    github: "https://github.com/iostream4YOU/Coding-Ducks-A-Coding-Platform",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Coding ducks = LeetCode + CodePen + CSS Battles
          </TypographyP>
          <TypographyP className="font-mono ">
            Coding Ducks is your coding dojo — where you level up your skills,
            battle in real-time code duels, and earn badges like a true code
            warrior. Track your progress, flex your brain, and climb the
            leaderboard. Ready to quack the code?
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Problems </TypographyH3>
          <p className="font-mono mb-2">
            Solve coding problems similar to LeetCode, enhancing your
            problem-solving skills across various languages.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codingducks/problems.png`,
              `${BASE_PATH}/codingducks/problem.png`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Ducklets</TypographyH3>
          <p className="font-mono mb-2">
            Collaborate in real-time with others in a multiplayer coding
            environment, just like CodePen but with a social twist.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codingducks/ducklets.png`,
              `${BASE_PATH}/codingducks/ducklet1.png`,
              `${BASE_PATH}/codingducks/ducklet2.png`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">UI Battles </TypographyH3>

          <p className="font-mono mb-2">
            Challenge yourself to create UI components with HTML/CSS/JS, and get
            instant feedback with an automated similarity scoring.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codingducks/css-battles.png`,
              `${BASE_PATH}/codingducks/css-battle.png`,
              `${BASE_PATH}/codingducks/css-battle2.png`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Contests </TypographyH3>
          <p className="font-mono mb-2">
            Organize or participate in timed coding competitions.
          </p>
          <SlideShow images={[`${BASE_PATH}/codingducks/contests.png`]} />
          <TypographyH3 className="my-4 mt-8">Playground </TypographyH3>
          <p className="font-mono mb-2">
            Test and execute your code instantly in my versatile online code
            runner.
          </p>
          <SlideShow images={[`${BASE_PATH}/codingducks/playground.png`]} />
          <TypographyH3 className="my-4 mt-8">Users</TypographyH3>

          <p className="font-mono mb-2">
            Track your progress, earn badges, and climb the rankings with
            detailed user profiles and activity tracking.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/codingducks/users.png`,
              `${BASE_PATH}/codingducks/user.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "coderoom",
    category: "Realtime collaboration",
    title: "CodeRoom",
    summary:
      "A real-time collaborative code editor with rooms and chat over Socket.io.",
    tags: ["React", "TypeScript", "Node.js", "Socket.io"],
    year: "2025",
    src: "/assets/projects-screenshots/coderoom/landing.png",
    screenshots: ["landing.png"],
    live: "https://coderoom-alpha.vercel.app/",
    github: "https://github.com/iostream4YOU/coderoom-frontend",
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.sockerio],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A shared code editor for pair programming, in the browser
          </TypographyP>
          <TypographyP className="font-mono">
            Generate a room ID, share it, and everyone in the room edits the
            same code in real time over Socket.io, with chat and a shared
            whiteboard for sketching ideas.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} liveLabel="Open a room" />
          <TypographyH3 className="my-4 mt-8">How to try it</TypographyH3>
          <p className="font-mono mb-2">
            Click &quot;Generate Unique Room Id&quot;, enter any username and
            join. Open the same room in a second tab to watch edits sync live.
          </p>
          <SlideShow images={[`${BASE_PATH}/coderoom/landing.png`]} />
        </div>
      );
    },
  },
  {
    id: "chess-assist-teardown",
    category: "Reverse engineering · Security",
    title: "Chess Assist Teardown",
    summary:
      "Reverse-engineered an obfuscated Chrome extension: 1.1 MB of JS to ~9,800 readable lines.",
    tags: ["Babel AST", "Node.js", "Chrome DevTools Protocol"],
    year: "2026",
    liveLabel: "Read the write-ups",
    src: "/assets/projects-screenshots/chess/cover.png",
    screenshots: ["cover.png"],
    live: "https://github.com/iostream4YOU/chess-assist-teardown",
    github: "https://github.com/iostream4YOU/chess-assist-teardown",
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.chrome],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.babel],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Taking apart an obfuscated Chrome extension, line by line
          </TypographyP>
          <TypographyP className="font-mono">
            I wrote a two-pass Babel AST deobfuscator that turned 1.1 MB of
            obfuscated JavaScript into about 9,800 readable lines and renamed
            500+ identifiers.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} liveLabel="Read the write-ups" />
          <TypographyH3 className="my-4 mt-8">What I found</TypographyH3>
          <p className="font-mono mb-2">
            I reconstructed the whole system: reading the board from the page on
            4 chess sites, running Stockfish in the tab over UCI, and autoplaying
            through the Chrome DevTools Protocol. The &quot;ELO&quot; setting
            turned out to be just a search-depth knob from 1 to 12.
          </p>
          <TypographyH3 className="my-4 mt-8">8 write-ups</TypographyH3>
          <p className="font-mono mb-2">
            Each write-up documents a security or privacy issue in the extension,
            with the evidence from the deobfuscated code.
          </p>
          <SlideShow images={[`${BASE_PATH}/chess/cover.png`]} />
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Portfolio",
    title: "This Portfolio",
    summary:
      "This site: Next.js, a 3D skills keyboard, live demos and smooth, accessible motion.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    year: "2026",
    src: "/assets/projects-screenshots/portfolio/landing.png",
    screenshots: ["landing.png"],
    live: "https://rishikeshakkalwar.vercel.app/",
    github: "https://github.com/iostream4YOU/My_portfolio",
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            A Next.js site built on an open-source portfolio template and
            customised with my own content, projects and the live Blinkit
            dashboard that runs entirely in the browser.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/landing.png`,
              `${BASE_PATH}/portfolio/projects.png`,
            ]}
          />
        </div>
      );
    },
  },
];
export default projects;
