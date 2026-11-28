"use client";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function MotionPreview({ src, title, autoPlayInView = false }: {
  src: string;
  title: string;
  autoPlayInView?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const syncPlayback = () => {
      if (!visible || document.hidden) video.pause();
      else if (autoPlayInView && !reduced.matches && !userPaused.current) {
        void video.play().catch(() => {});
      }
    };
    const preferenceChanged = () => {
      if (reduced.matches) video.pause();
      else syncPlayback();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.01;
      syncPlayback();
    }, { threshold: [0, 0.01] });
    observer.observe(video);
    reduced.addEventListener("change", preferenceChanged);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", preferenceChanged);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [autoPlayInView, src]);
  return (
    <>
      <video
        ref={ref}
        className={playing ? "tile-film playing" : "tile-film"}
        aria-hidden="true"
        preload="none"
        muted
        loop={autoPlayInView}
        playsInline
        src={src}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        className="preview-toggle"
        type="button"
        aria-label={(playing ? "Pause " : "Play ") + title + " preview"}
        onClick={() => {
          const video = ref.current;
          if (!video) return;
          userPaused.current = !video.paused;
          if (video.paused) void video.play().catch(() => setPlaying(false));
          else video.pause();
        }}
      >
        {playing ? <Pause size={15} /> : <Play size={15} />}
        <span>{playing ? "Pause" : "Preview"}</span>
      </button>
    </>
  );
}
