"use client";

import { useEffect, useRef, useState } from "react";
import { FloatingSlot } from "./FloatingSlot";
import { TopLink } from "./TopLink";

/**
 * Кругла кнопка «↑» внизу справа: зʼявляється після першого екрана на сторінках, довших за два екрани.
 * Одна на сайт, у `app/SiteShell.tsx` перед футером (`SiteBackToTop`); у кейсі її місце займає `CaseTocButton`.
 */
export function BackToTop() {
  const firstScreenRef = useRef<HTMLDivElement>(null);
  const [passed, setPassed] = useState(false);
  const [long, setLong] = useState(false);

  useEffect(() => {
    const firstScreen = firstScreenRef.current;
    if (!firstScreen) return;
    const observer = new IntersectionObserver(([entry]) => setPassed(!entry.isIntersecting));
    observer.observe(firstScreen);

    const measure = () => setLong(document.documentElement.scrollHeight > 2 * window.innerHeight);
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      <div ref={firstScreenRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-dvh w-px" />
      <FloatingSlot visible={passed && long}>
        <TopLink />
      </FloatingSlot>
    </>
  );
}
