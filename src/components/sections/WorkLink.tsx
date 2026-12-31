import "@/components/Button/Arrow.css";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { PageLink } from "@/components/PageLink/PageLink";
import { getText } from "@/i18n/server";
import { defaultLang, type Lang } from "@/lib/i18n";

/** Поки кейсів автоматизації на сайті немає, посилання веде в портфоліо на Notion. Воно українською, тож лише для українських сторінок. */
const AUTOMATION_PORTFOLIO = "https://ostrovska-portfolio.notion.site/Portfolio-AI-Automator-UA-40affa1116e281bfaed1e92f96241b09";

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
    <PageLink href={href} className={linkClass}>
      {children}
      <span aria-hidden="true" className="arrow-nudge">→</span>
    </PageLink>
  );
}

/**
 * «Мої автоматизації»: головна (FeaturedWork) і /about (AboutExperience). `published` – чи є опублікований кейс
 * автоматизації (`hasAutomation`): тоді веде на /automation, інакше – у портфоліо на Notion, у новій вкладці.
 * Іншою мовою без кейсів посилання немає.
 */
export function AutomationLink({ published, lang }: { published: boolean; lang: Lang }) {
  const { title } = getText(lang, "common").automation;
  if (!published && lang !== defaultLang) return null;
  return published ? (
    <WorkLink href="/automation">{title}</WorkLink>
  ) : (
    <WorkLink href={AUTOMATION_PORTFOLIO} external>{title}</WorkLink>
  );
}

/** «Ще я автоматизую рутину з n8n і AI. Мої автоматизації →»: під рамкою на /work, коли є що показати. */
export function AutomationNote({ lang }: { lang: Lang }) {
  const text = getText(lang, "common").automation;
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-body">
      <span>{text.note}</span>
      <WorkLink href="/automation">{text.title}</WorkLink>
    </p>
  );
}
