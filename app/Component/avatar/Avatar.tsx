import React from "react";

export default function Avatar() {
  return (
    <div className="relative group isolate">
      {/* Keyframes for the trophy badge "pop" — kept local so they don't
          depend on globals from Hero.tsx and don't flicker on hydration. */}
      <style>{`
        @keyframes trophy-pop {
          0%   { opacity: 0; transform: scale(0.4) rotate(-12deg); }
          60%  { opacity: 1; transform: scale(1.15) rotate(4deg); }
          100% { opacity: 1; transform: scale(1)    rotate(0deg); }
        }
        @keyframes trophy-pop-2 {
          0%   { opacity: 0; transform: scale(0.4) rotate(12deg); }
          60%  { opacity: 1; transform: scale(1.15) rotate(-4deg); }
          100% { opacity: 1; transform: scale(1)     rotate(0deg); }
        }

        /* Rust crab orbit animation - subtle movement around the avatar */
        @keyframes crab-orbit {
          0%   { transform: translate(0, 0) rotate(0deg); }
          25%  { transform: translate(8px, -4px) rotate(-5deg); }
          50%  { transform: translate(4px, 8px) rotate(3deg); }
          75%  { transform: translate(-6px, 4px) rotate(5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        .crab-orbit {
          animation: crab-orbit 6s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

      {/* Glow ring */}
      <div
        className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      <figure
        className="relative mx-auto rounded-full p-1 bg-white dark:bg-slate-900 ring-1 ring-slate-900/5 dark:ring-white/10 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {/*
          Plain <img> for the LCP element — bypasses Next.js's image optimizer
          (saves a server round-trip on first visit) and lets the browser
          paint the moment the bitmap decodes. The matching <link rel="preload">
          in app/layout.tsx tells the browser to start fetching before the
          HTML even parses.
        */}
        <img
          src="/Avatar.webp"
          alt="Wahb"
          width={150}
          height={150}
          decoding="async"
          fetchPriority="high"
          loading="eager"
          className="rounded-full object-cover w-full h-full"
        />
      </figure>

      {/* Badge 1 — Hack for Humanity (top right) */}
      <div
        aria-label="3rd Place — Hack for Humanity 2026"
        title="3rd Place — Hack for Humanity 2026"
        className="
    absolute -top-1 -right-1
    inline-flex items-center gap-0.5
    px-1.5 py-0.5
    rounded-full
    text-[10px] font-black leading-none
    border border-yellow-300/80 dark:border-amber-500/40
    bg-yellow-400 dark:bg-amber-950
    text-yellow-950 dark:text-yellow-300
    shadow-md shadow-yellow-400/50 dark:shadow-amber-500/20
    select-none pointer-events-none
  "
        style={{
          zIndex: 50,
          animation: "trophy-pop 0.4s cubic-bezier(0.22,1,0.36,1) 0.9s both",
        }}
      >
        🏆 3rd
      </div>

      {/* Badge 2 — Hackonomics Technical Award (top left) */}
      <div
        aria-label="Technical Award — Hackonomics 2026"
        title="Technical Award — Hackonomics 2026"
        className="
          absolute -top-1 -left-1
          inline-flex items-center gap-0.5
          px-1.5 py-0.5
          rounded-full
          text-[10px] font-black leading-none
          border border-blue-600/80 dark:border-blue-700/60
          bg-blue-600 dark:bg-blue-700
          text-white
          shadow-md shadow-blue-600/50
          select-none pointer-events-none
        "
        style={{
          zIndex: 50,
          animation: "trophy-pop-2 0.4s cubic-bezier(0.22,1,0.36,1) 1.1s both",
        }}
      >
        🏆 Tech
      </div>

      {/* Rust crab badge (bottom right) — cute little mascot */}
      <div
        aria-label="Built with Rust"
        title="Built with Rust"
        className="
          absolute -bottom-1 -right-1
          inline-flex items-center justify-center
          w-7 h-7
          rounded-full
          text-base leading-none
          border border-orange-400/80 dark:border-orange-500/60
          bg-gradient-to-br from-orange-100 to-amber-200 dark:from-orange-900/50 dark:to-amber-900/50
          text-orange-700 dark:text-orange-300
          shadow-md shadow-orange-400/30 dark:shadow-orange-500/20
          select-none pointer-events-none
          crab-orbit
        "
        style={{
          zIndex: 50,
          animation: "trophy-pop 0.4s cubic-bezier(0.22,1,0.36,1) 1.3s both, crab-orbit 6s ease-in-out infinite",
          animationDelay: "1.3s, 7.3s",
        }}
      >
        🦀
      </div>
    </div>
  );
}