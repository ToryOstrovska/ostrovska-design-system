import Link from "next/link";
import "@/components/Button/Arrow.css";
import { uiText } from "@/lib/ui-text";

/** Посилання-рядок зі стрілкою під роботами: «Усі роботи →», «Мої автоматизації →». */
export function WorkLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 text-button decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
      <span aria-hidden="true" className="arrow-nudge">→</span>
    </Link>
  );
}

/** «Ще я автоматизую рутину з n8n і AI. Мої автоматизації →»: на головній і на /work, коли є що показати. */
export function AutomationNote() {
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-body">
      <span>{uiText.automation.note}</span>
      <WorkLink href="/automation">{uiText.automation.title}</WorkLink>
    </p>
  );
}
