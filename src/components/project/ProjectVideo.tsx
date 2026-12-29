"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { projectPageText } from "@/data/projectPages";

interface ProjectVideoProps {
  src: string;
  poster: string;
  label: string;
}

/** A silent video. It loads and starts only when the reader presses Play. */
export default function ProjectVideo({ src, poster, label }: ProjectVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    video.current?.play();
    // The button goes away, so the keyboard moves on to the video
    video.current?.focus();
  };

  return (
    <div className="project-video">
      <video
        ref={video}
        src={src}
        aria-label={label}
        controls={started}
        muted
        playsInline
        preload="none"
        tabIndex={started ? 0 : -1}
      />
      {!started && (
        <button type="button" onClick={start} aria-label={projectPageText.play}>
          <Image
            src={poster}
            alt=""
            fill
            preload
            sizes="(max-width: 1020px) 100vw, 980px"
          />
          <svg viewBox="0 0 92 92" aria-hidden="true">
            <circle cx="46" cy="46" r="46" />
            <path d="M36 27v38l32 -19z" />
          </svg>
        </button>
      )}
    </div>
  );
}
