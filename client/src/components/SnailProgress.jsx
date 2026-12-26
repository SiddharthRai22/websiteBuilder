import React, { useId } from "react";

export default function SnailProgress({ progress, completing = false }) {
  const id = useId().replace(/:/g, "");
  const paint = (name) => `url(#${id}-${name})`;
  const value = Math.min(100, Math.max(0, progress));

  return (
    <div className={`snail-card${completing ? " snail-completing" : ""}`} style={{ "--snail-progress": `${value}%` }}
      role="progressbar" aria-label="Website generation" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
      <div className="snail-track" />
      <div className="snail-fill" />
      <svg className="snail-figure" viewBox="0 0 240 140" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#a5ff64" /><stop offset=".38" stopColor="#55e82c" />
            <stop offset=".7" stopColor="#21bf25" /><stop offset="1" stopColor="#139c31" />
          </linearGradient>
          <radialGradient id={`${id}-shell`} cx="34%" cy="25%" r="76%">
            <stop stopColor="#fff0d8" /><stop offset=".35" stopColor="#f4d8b7" />
            <stop offset=".72" stopColor="#e5b28a" /><stop offset=".91" stopColor="#c58b62" />
            <stop offset="1" stopColor="#a96d45" />
          </radialGradient>
          <filter id={`${id}-shadow`} x="-50%" y="-100%" width="200%" height="300%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <ellipse cx="116" cy="125" rx="43" ry="8" fill="#80634b" opacity=".38" filter={paint("shadow")} />
        <path d="M3 74 Q18 61 43 58 Q68 54 89 64 Q128 70 165 61 Q182 57 193 62 Q201 68 192 79 Q180 88 154 85 L66 86 Q34 86 3 74Z"
          fill={paint("body")} stroke="#139b28" strokeWidth="3" strokeLinejoin="round" />
        <path d="M12 73 Q38 60 64 64 M163 65 Q177 62 187 66" fill="none" stroke="#ceff99" strokeWidth="3.5" strokeLinecap="round" />
        <g className="snail-antennae" fill="none" stroke="#18bc45" strokeWidth="3.5" strokeLinecap="round">
          <path d="M189 68 Q201 54 210 36" /><path d="M190 73 Q204 82 221 98" />
          <circle cx="211" cy="34" r="4.5" fill="#22d54c" /><circle cx="222" cy="100" r="4.5" fill="#22d54c" />
        </g>
        <circle cx="112" cy="70" r="57.5" fill={paint("shell")} stroke="#c59571" strokeWidth="2" />
        <circle cx="112" cy="70" r="51" fill="none" stroke="#f8dfc2" strokeWidth="3" opacity=".8" />
        <path d="M153 47 C138 23 105 23 83 42 C60 62 65 96 88 109 C109 122 139 111 148 90 C157 69 141 48 123 44 C105 40 87 52 84 69 C80 86 93 101 108 102 C124 104 137 94 138 81 C140 68 130 58 119 57 C107 56 98 64 97 74 C96 84 104 92 113 92 C123 92 129 85 128 77 C127 70 120 66 115 68 C109 70 108 76 112 80"
          fill="none" stroke="#bd784a" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M149 43 C132 25 105 26 86 42 M82 56 C69 77 78 98 96 108 M91 68 C93 54 108 46 121 49 M101 75 C101 65 111 60 120 63"
          fill="none" stroke="#ffe9d1" strokeWidth="3" strokeLinecap="round" opacity=".9" />
        <path d="M76 52 Q88 27 115 23" fill="none" stroke="#fff5e6" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      </svg>
      <span className="snail-percent" aria-hidden="true">{value}%</span>
    </div>
  );
}
