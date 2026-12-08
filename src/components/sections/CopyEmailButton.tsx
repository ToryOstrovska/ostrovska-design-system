"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";

/** Скільки на кнопці видно «Скопійовано», мс. */
const COPIED_MS = 2000;

const TEXT = {
  copy: "Скопіювати пошту",
  copied: "Скопійовано",
  failed: "Не вдалося скопіювати, виділіть адресу вручну",
} as const;

export interface CopyEmailButtonProps {
  email: string;
  /** id елемента з адресою на сторінці: якщо скопіювати не вдалося, текст у ньому виділяється. */
  addressId: string;
}

/**
 * Кнопка «Скопіювати пошту» (docs/contact.md, розділ contact-channels). Успіх — 2 с «Скопійовано» на кнопці;
 * збій — рядок під кнопкою до наступного натискання. Обидва повідомлення озвучує область `aria-live`
 * поруч із кнопкою: усередині `<button>` вона озвучується ненадійно.
 */
export function CopyEmailButton({ email, addressId }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Next лишає попередню сторінку прихованою зі станом (cacheComponents): пішли зі сторінки — скидаємо і таймер, і напис.
  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      setStatus("idle");
    },
    [],
  );

  async function handleClick() {
    clearTimeout(timerRef.current);
    setStatus("idle");
    try {
      // Без https (крім localhost) navigator.clipboard немає: це теж збій.
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timerRef.current = setTimeout(() => setStatus("idle"), COPIED_MS);
    } catch {
      setStatus("failed");
      const address = document.getElementById(addressId);
      if (address) window.getSelection()?.selectAllChildren(address);
    }
  }

  return (
    <div>
      <Button variant="secondary" size="lg" onClick={handleClick} className="w-full">
        {status === "copied" ? TEXT.copied : TEXT.copy}
      </Button>
      <div aria-live="polite">
        {status === "copied" && <p className="sr-only">{TEXT.copied}</p>}
        {status === "failed" && <p className="pt-2 text-center text-small text-danger">{TEXT.failed}</p>}
      </div>
    </div>
  );
}
