"use client";

import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Accordion } from "@/components/Accordion/Accordion";
import { useText } from "@/i18n/client";
import { FoxGame } from "@/src/components/game/FoxGame";
import { GameRules } from "@/src/components/game/GameRules";
import { SectionHeading } from "./Section";

/** Уміст /play: назва з кнопкою «?», гра, згорнуті правила. «?» розгортає правила й прокручує до них, ще раз – згортає. */
export function PlayArea({ intro }: { intro?: boolean }) {
  const text = useText("play");
  const rulesId = useId();
  const rulesRef = useRef<HTMLDivElement>(null);
  const [rulesOpen, setRulesOpen] = useState(false);

  function toggleRules() {
    // Спершу розгорнути: без тексту правил сторінка може бути закороткою, щоб прокрутити до них.
    flushSync(() => setRulesOpen(!rulesOpen));
    // Плавно чи миттєво – вирішує scroll-behavior у globals.css.
    if (!rulesOpen) rulesRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <div className="flex items-center gap-3 md:gap-4">
        <SectionHeading id="play-title" headingLevel={1}>
          {text.title}
        </SectionHeading>
        <button
          type="button"
          aria-label={text.rules}
          title={text.rules}
          aria-expanded={rulesOpen}
          aria-controls={rulesId}
          onClick={toggleRules}
          className="size-11 shrink-0 cursor-pointer rounded-control border-2 border-ink bg-canvas text-lead font-semibold text-ink transition-press hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-expanded:bg-ink aria-expanded:text-canvas"
        >
          ?
        </button>
      </div>
      <FoxGame intro={intro} />
      <div ref={rulesRef} id={rulesId}>
        <Accordion title={text.rules} headingLevel={2} open={rulesOpen} onOpenChange={setRulesOpen}>
          <GameRules />
        </Accordion>
      </div>
    </>
  );
}
