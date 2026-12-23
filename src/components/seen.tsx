"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Marks its children once they scroll into view; CSS handles the motion. */
export function Seen({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        } else {
          setSeen((prev) => prev ?? false);
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-seen={seen === null ? undefined : seen} className={className}>
      {children}
    </div>
  );
}
