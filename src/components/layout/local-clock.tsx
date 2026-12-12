"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Istanbul",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function formatIstanbulTime(date: Date): string {
  return formatter.format(date);
}

export function LocalClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatIstanbulTime(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p
      aria-label={time ? `Istanbul local time ${time}` : undefined}
      className="min-h-[1rem] text-[0.75rem] font-normal tabular-nums tracking-[0.01em] text-text-muted"
    >
      {time ? `IST ${time}` : "\u00A0"}
    </p>
  );
}
