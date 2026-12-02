"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { SiGithub, SiLeetcode, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import { FadeUp, SectionHeading } from "../motion";

const QUICK_LINKS = [
  { name: "Resume (PDF)", detail: "One page, updated Nov 2026", href: config.resume, icon: <FileText className="w-5 h-5" aria-hidden /> },
  { name: "LinkedIn", detail: "/in/rishiakki", href: config.social.linkedin, icon: <SiLinkedin className="w-5 h-5" aria-hidden /> },
  { name: "GitHub", detail: "@iostream4YOU", href: config.social.github, icon: <SiGithub className="w-5 h-5" aria-hidden /> },
  { name: "LeetCode", detail: "1,124 problems solved", href: config.social.leetcode, icon: <SiLeetcode className="w-5 h-5" aria-hidden /> },
];

const ContactSection = () => {
  return (
    <section id="contact" className="relative z-10 min-h-screen max-w-7xl mx-auto px-4 pb-24">
      <SectionHeading id="contact" kicker="Hiring? Let's talk">
        LET&apos;S WORK <br />
        TOGETHER
      </SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 z-[9999]">
        <FadeUp>
          <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl h-full">
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl">Contact Form</CardTitle>
              <CardDescription>
                Email me directly at{" "}
                <a
                  href={`mailto:${config.email}`}
                  className="text-neutral-900 dark:text-gray-200 underline underline-offset-4 decoration-yellow-400/60 hover:decoration-yellow-400 cursor-can-hover rounded-lg"
                >
                  {config.email.replace(/@/g, "(at)")}
                </a>{" "}
                or drop your details here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </FadeUp>
        <FadeUp delay={0.1}>
          <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl h-full">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl">Quick links</CardTitle>
              <CardDescription>
                Based in Hyderabad, open to relocating anywhere in India or working remotely. Open to SDE,
                backend and AI/ML roles, and I can join immediately.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 font-sans">
                {QUICK_LINKS.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-lg border border-black/10 dark:border-white/10 px-4 py-3 transition-colors hover:border-yellow-400/70 hover:bg-yellow-400/5"
                    >
                      <span className="text-neutral-700 dark:text-neutral-200">{l.icon}</span>
                      <span className="flex-1">
                        <span className="block text-sm font-medium">{l.name}</span>
                        <span className="block text-xs text-neutral-500">{l.detail}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-current" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </FadeUp>
      </div>
    </section>
  );
};
export default ContactSection;
