import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FieldError } from "@/components/FormField/FieldError";
import { FormField } from "@/components/FormField/FormField";
import { useText } from "@/i18n/client";
import { cleanNick, NICK_MAX, nickKey, nickLength, nickProblem } from "@/lib/leaderboard/nick";
import type { SaveOutcome } from "./useLeaderboard";

export interface NickFormProps {
  /** Нік із минулого забігу, щоб не вписувати знову. */
  initialNick: string;
  onSave: (nick: string, confirmed: boolean) => Promise<SaveOutcome>;
  /** Записано (`place`) або результату не вистачило до 500 найкращих. */
  onDone: (place: number | null) => void;
}

/** Нік для рейтингу у вікні «Кінець гри». Образливі слова знає лише сервер, решту перевіряємо ще до запиту. */
export function NickForm({ initialNick, onSave, onDone }: NickFormProps) {
  const text = useText("play");
  const failureId = useId();
  const inputId = useId();
  const [nick, setNick] = useState(initialNick);
  const [problem, setProblem] = useState<Exclude<SaveOutcome["status"], "saved" | "low"> | null>(null);
  const [sending, setSending] = useState(false);
  // Ставиться синхронно: друге натискання до перемальовки не пройде.
  const sendingRef = useRef(false);
  /** Нік, про який сервер уже сказав «є»: повторне натискання з ним записує. */
  const taken = useRef<string | null>(null);

  const nickErrors = { empty: text.nickEmpty, bad: text.nickBad, taken: text.nickTaken(cleanNick(nick)) };
  const failures = { tooMany: text.tooMany, off: text.boardOff, invalid: text.saveError, error: text.saveError };
  const nickError = problem && problem in nickErrors ? nickErrors[problem as keyof typeof nickErrors] : undefined;
  const failure = problem && problem in failures ? failures[problem as keyof typeof failures] : undefined;

  function show(next: NonNullable<typeof problem>) {
    setProblem(next);
    if (next in nickErrors) document.getElementById(inputId)?.focus();
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sendingRef.current) return;
    const own = nickProblem(cleanNick(nick));
    if (own) return show(own);
    sendingRef.current = true;
    setSending(true);
    setProblem(null);
    const result = await onSave(nick, taken.current === nickKey(nick));
    sendingRef.current = false;
    setSending(false);
    if (result.status === "saved") return onDone(result.place);
    if (result.status === "low") return onDone(null);
    if (result.status === "taken") taken.current = nickKey(nick);
    show(result.status);
  }

  return (
    <form method="post" noValidate aria-label={text.nickLabel} onSubmit={submit} className="flex w-full flex-col gap-3 text-left">
      <FormField
        id={inputId}
        label={text.nick}
        name="nick"
        value={nick}
        onChange={(event) => {
          setNick(event.target.value);
          setProblem(null);
        }}
        hint={text.hint}
        counter={{ value: nickLength(cleanNick(nick)), max: NICK_MAX }}
        error={Boolean(nickError)}
        errorMessage={nickError}
        // off: браузер не запамʼятовує нік – гра в ньому нічого не зберігає (/datenschutz, розділ 8).
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
      />
      <Button type="submit" loading={sending} aria-describedby={failure ? failureId : undefined}>
        {text.save}
      </Button>
      <FieldError id={failureId} message={failure} />
    </form>
  );
}
