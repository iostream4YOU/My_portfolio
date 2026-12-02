"use client";

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import React, { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Fades and lifts its children into place the first time they scroll into view. */
export const FadeUp = ({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article";
}) => {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </Comp>
  );
};

/**
 * Counts up to a number when it scrolls into view. `value` is the final text,
 * e.g. "1,124", "57/57" or "1.1 s": the first number in it is animated and the
 * rest of the text is kept as-is.
 */
export const CountUp = ({ value, className }: { value: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/[\d,]+(\.\d+)?/);
  const [text, setText] = useState(value);

  useEffect(() => {
    if (!match || reduce || !inView) return;
    const raw = match[0];
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = match[1] ? match[1].length - 1 : 0;
    const useCommas = raw.includes(",");
    const fmt = (n: number) => {
      const fixed = n.toFixed(decimals);
      return useCommas ? Number(fixed).toLocaleString("en-US") : fixed;
    };
    setText(value.replace(raw, fmt(0)));
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setText(value.replace(raw, fmt(v))),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)} aria-label={value}>
      <span aria-hidden>{text}</span>
    </span>
  );
};

/** A card with a soft light that follows the cursor. */
export const SpotlightCard = ({
  children,
  className,
  color = "rgba(250, 204, 21, 0.12)",
}: {
  children: ReactNode;
  className?: string;
  color?: string;
}) => {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const background = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
  return (
    <div
      className={cn("group relative overflow-hidden", className)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-300);
        y.set(-300);
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative">{children}</div>
    </div>
  );
};

export const SectionHeading = ({
  children,
  id,
  kicker,
  className,
  anchor = false,
}: {
  children: ReactNode;
  id: string;
  kicker?: string;
  className?: string;
  /** Put `id` on the heading itself (when the surrounding section doesn't have it). */
  anchor?: boolean;
}) => (
  <div id={anchor ? id : undefined} className={cn("pt-16 mb-14 text-center scroll-mt-16", className)}>
    {kicker && (
      <FadeUp>
        <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] text-yellow-700 dark:text-yellow-400 mb-4">
          {kicker}
        </p>
      </FadeUp>
    )}
    <a href={`#${id}`} className="focus-visible:outline-none">
      <h2
        className={cn(
          "bg-clip-text text-4xl text-center text-transparent md:text-7xl",
          "bg-gradient-to-b from-black/80 to-black/50",
          "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20"
        )}
      >
        {children}
      </h2>
    </a>
  </div>
);
