"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";

export function PortraitSequence() {
  const [take, setTake] = useState(0);
  return (
    <figure className="sequence">
      <div className="stage" key={take}>
        <svg
          className="tracks"
          viewBox="0 0 520 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="dots"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r=".8" fill="var(--rule)" />
            </pattern>
          </defs>
          <rect width="520" height="400" fill="url(#dots)" />
          <g className="orbits" transform="rotate(-29 265 203)" fill="none">
            {Array.from({ length: 7 }, (_, i) => (
              <ellipse
                key={i}
                cx="265"
                cy="203"
                rx={235 - i * 2}
                ry={103 + i * 7}
                stroke="var(--signal)"
                opacity={0.25 + i * 0.07}
                strokeWidth=".9"
              />
            ))}
          </g>
          <path
            className="trajectory"
            d="M22 316 C 55 276, 85 122, 164 115 S 349 177, 467 62"
            fill="none"
            stroke="var(--signal)"
            strokeWidth="1.5"
            pathLength="1"
          />
          <g className="curve-handles" stroke="var(--signal)" fill="var(--canvas)">
            <path d="M115 119.34 213 110.66 M435 93.19 467 62" fill="none" opacity=".6" />
            <circle cx="115" cy="119.34" r="2" />
            <circle cx="213" cy="110.66" r="2" />
            <circle cx="435" cy="93.19" r="2" />
            <rect x="160" y="111" width="8" height="8" />
          </g>
          <path className="curve-keyframe" d="m467 56 6 6-6 6-6-6z" stroke="var(--signal)" fill="var(--canvas)" />
        </svg>
        <img
          className="portrait-image"
          src="/images/portrait-600.webp"
          srcSet="/images/portrait-360.webp 360w, /images/portrait-480.webp 480w, /images/portrait-600.webp 600w, /images/portrait-900.webp 900w"
          sizes="(max-width: 540px) calc((100vw - 40px) * .7), (max-width: 700px) 330px, (max-width: 1400px) 35vw, 496px"
          alt="Baktash Wahidy in sunglasses, rendered in halftone"
          width="900"
          height="900"
          fetchPriority="high"
        />
        <span className="crop-marks" aria-hidden="true" />
      </div>
      <figcaption className="sequence-controls">
        <span className="sequence-label">Portrait sequence</span>
        <span className="ruler" aria-hidden="true">
          <i key={take} />
        </span>
        <button
          type="button"
          aria-label="Replay portrait animation"
          onClick={() => setTake(take + 1)}
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}
