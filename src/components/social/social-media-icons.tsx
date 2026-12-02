"use client";

import React from "react";
import { Button } from "../ui/button";
import { SiGithub, SiHackerrank, SiLeetcode, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  { name: "GitHub", href: config.social.github, icon: <SiGithub size={22} aria-hidden /> },
  { name: "LinkedIn", href: config.social.linkedin, icon: <SiLinkedin size={22} aria-hidden /> },
  { name: "LeetCode", href: config.social.leetcode, icon: <SiLeetcode size={22} aria-hidden /> },
  { name: "HackerRank", href: config.social.hackerrank, icon: <SiHackerrank size={22} aria-hidden /> },
];

const SocialMediaButtons = () => {
  return (
    <div className="z-10 flex">
      {BUTTONS.map((button) => (
        <Button asChild variant={"ghost"} key={button.name} className="text-neutral-700 dark:text-white">
          <Link href={button.href} target="_blank" rel="noopener noreferrer" aria-label={`${button.name} profile`}>
            {button.icon}
          </Link>
        </Button>
      ))}
    </div>
  );
};

export default SocialMediaButtons;
