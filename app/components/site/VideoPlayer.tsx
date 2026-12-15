"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  poster: string;
  title: string;
  ratio: "16x9" | "9x16";
  duration?: string;
  priority?: boolean;
};

/** Click-to-play: only the poster loads with the page; the MP4 (compressed 720p) loads when the visitor presses play. */
export default function VideoPlayer({ src, poster, title, ratio, duration, priority }: Props) {
  const [playing, setPlaying] = useState(false);
  const [w, h] = ratio === "16x9" ? [1280, 720] : [720, 1280];
  return (
    <div className={`video video-${ratio}`}>
      {playing ? (
        <video src={src} poster={poster} controls autoPlay playsInline preload="auto" aria-label={title} />
      ) : (
        <button
          type="button"
          className="video-btn"
          aria-label={`Watch${duration ? ` · ${duration}` : ""}: ${title}`}
          onClick={() => {
            setPlaying(true);
            (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "video_play", { video_title: title });
          }}
        >
          <Image src={poster} alt={title} width={w} height={h} priority={priority} sizes={ratio === "16x9" ? "(max-width: 960px) 100vw, 580px" : "380px"} />
          <span className="video-play"><i aria-hidden="true" />Watch{duration ? ` · ${duration}` : ""}</span>
        </button>
      )}
    </div>
  );
}
