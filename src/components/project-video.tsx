"use client";

import { useReducedMotion } from "framer-motion";
import React, { useEffect, useRef } from "react";

/** A short muted demo loop. Autoplays unless the visitor prefers reduced motion. */
const ProjectVideo = ({
  webm,
  mp4,
  poster,
  label,
  className = "",
}: {
  webm?: string;
  mp4: string;
  poster?: string;
  label: string;
  className?: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [reduce]);

  return (
    <video
      ref={ref}
      className={`w-full rounded-xl border border-black/10 dark:border-white/10 ${className}`}
      muted
      loop
      playsInline
      controls={!!reduce}
      preload="metadata"
      poster={poster}
      aria-label={label}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
};

export default ProjectVideo;
