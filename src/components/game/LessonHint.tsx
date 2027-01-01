"use client";

import { useText } from "@/i18n/client";
import { lessonSprites, type LessonView } from "./lesson";
import { SpriteIcon } from "./SpriteIcon";

export interface LessonHintProps {
  /** `null` – навчання не йде: лишається порожнє місце для скрінрідера, щоб він прочитав уже першу підказку. */
  view: LessonView | null;
}

/**
 * Підказка навчання: малюнок, «Крок 5 з 10», завдання чи відповідь. Стоїть над лісом, під сердечками й паузою (`game-hint`
 * у FoxGame.css), дотиків не ловить. Правильно чи ні – словами, рамка лише повторює.
 */
export function LessonHint({ view }: LessonHintProps) {
  const text = useText("play");
  const sprite = view && lessonSprites[view.step];

  function words({ step, note, touch }: LessonView) {
    if (note === "task") {
      const [key, tap = key] = text[`s_${step}`];
      return touch ? tap : key;
    }
    return { ok: text.tOk, miss: text.tMiss, on: text.tOn, hit1: text.tHit1, hit2: text.tHit2 }[note];
  }

  const border = !view || view.note === "task" ? "border-action" : view.note === "ok" || view.note === "on" ? "border-decor-olive" : "border-danger";

  return (
    <div role="status" data-theme="dark" className="game-hint pointer-events-none absolute">
      {view && (
        <div className={`flex items-center gap-3 rounded-field border-2 bg-canvas px-4 py-2 text-ink ${border}`}>
          {sprite && <SpriteIcon name={sprite} />}
          <div>
            <p className="text-small text-ink-muted">{text.tNum(view.number, view.total)}</p>
            <p className="text-body font-semibold text-pretty lg:text-lead">{words(view)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
