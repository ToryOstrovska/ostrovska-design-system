"use client";

import { useEffect, useId, useRef, useState } from "react";
import infoIcon from "@/assets/icon-info.svg";
import { PageLink } from "@/components/PageLink/PageLink";
import { useLang, useText } from "@/i18n/client";

export interface VideoInfoProps {
  /** Сервіс, плеєр якого завантажиться після натискання: «Vimeo» або «Loom». */
  service: string;
  /** Підпис відео: видно лише у віконці. */
  note?: string;
}

/**
 * Рядок під відео з Vimeo чи Loom і кнопка «i» з подробицями. Віконце відкриває лише натискання;
 * закривають повторне натискання, Escape, клік поза ним або перехід фокуса далі.
 */
export function VideoInfo({ service, note }: VideoInfoProps) {
  const text = useText("work").video;
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onClick = (event: MouseEvent) => {
      if (boxRef.current?.contains(event.target as Node)) return;
      setOpen(false);
      // Клік по іншій кнопці чи посиланню вже переніс фокус туди. Клік по порожньому місцю — повертаємо на «i».
      const active = document.activeElement;
      if (!active || active === document.body || active.contains(boxRef.current)) buttonRef.current?.focus({ preventScroll: true });
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus({ preventScroll: true });
    };
    // Клік усередині плеєра до сторінки не доходить: видно лише, що фокус перейшов у <iframe>.
    const onWindowBlur = () => {
      if (document.activeElement instanceof HTMLIFrameElement) setOpen(false);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", onWindowBlur);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [open]);

  return (
    <div
      ref={boxRef}
      onBlur={({ relatedTarget }) => {
        if (relatedTarget && !boxRef.current?.contains(relatedTarget)) setOpen(false);
      }}
      className="relative mt-2 flex items-center text-small text-ink"
    >
      <p>{text.privacy(service)}</p>
      <button
        ref={buttonRef}
        type="button"
        aria-label={text.info}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-control transition-press hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5">
          <use href={`${infoIcon.src}#icon`} />
        </svg>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-0 z-10 w-full max-w-80 rounded-field border border-ink-muted bg-surface p-4"
      >
        <p>{text.ipNote(service)}</p>
        <PageLink
          href={`/datenschutz#datenschutz-${lang}-video`}
          className="inline-flex min-h-6 items-center underline underline-fade decoration-1 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {text.policy}
        </PageLink>
        {note && <p className="mt-2 text-ink-muted">{note}</p>}
      </div>
    </div>
  );
}
