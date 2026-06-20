"use client";

import { useEffect, useState } from "react";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Dar_es_Salaam",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function Footer() {
  // Start `null` so the server-rendered HTML and the first client render
  // match exactly (server has no concept of "now"). We fill in the real
  // time after mount to avoid a hydration mismatch.
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    // A ticking clock is one of the few legitimate cases for setting state
    // directly in an effect (it's the bridge to the external "wall clock"
    // system) — the lint rule is right to flag this pattern by default.
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="mt-auto border-t border-border/80 bg-white/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 font-mono text-[11px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          <span>Status: online</span>
          <span className="text-border">·</span>
          <span>Dar es Salaam {time ?? "--:--:--"} EAT</span>
        </div>
        <div>© {new Date().getFullYear()} Howard Mugassa</div>
      </div>
    </footer>
  );
}
