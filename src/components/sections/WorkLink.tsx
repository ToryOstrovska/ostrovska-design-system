import Link from "next/link";
import "@/components/Button/Arrow.css";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { uiText } from "@/lib/ui-text";

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-button decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Посилання-рядок зі стрілкою біля робіт: «Усі роботи →». `external` — інший сайт: нова вкладка й стрілка ↗. */
export function WorkLink({ href, external = false, children }: { href: string; external?: boolean; children: string }) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <span>
          {children}
          <NewTabHint />
        </span>
        <span aria-hidden="true" className="arrow-nudge">↗</span>
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {children}
      <span aria-hidden="true" className="arrow-nudge">→</span>
    </Link>
  );
}

/** «Ще я автоматизую рутину з n8n і AI. Мої автоматизації →»: під рамкою на /work, коли є що показати. */
export function AutomationNote() {
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-body">
      <span>{uiText.automation.note}</span>
      <WorkLink href="/automation">{uiText.automation.title}</WorkLink>
    </p>
  );
}
