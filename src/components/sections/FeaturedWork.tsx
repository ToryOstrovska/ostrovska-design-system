import { WorkCard } from "@/components/WorkCard/WorkCard";
import { uiText } from "@/lib/ui-text";
import { CaseCover, type CaseCardData } from "./CaseCover";
import { Section, SectionHeading } from "./Section";
import { AutomationNote, WorkLink } from "./WorkLink";

/** Ширина обкладинки в картці: 591 (1440), половина контенту (768, 1024), уся картка (375). */
const sizes = {
  scene: { wide: "(min-width: 1440px) 591px, (min-width: 1024px) calc(50vw - 132px), (min-width: 768px) calc(50vw - 92px), calc(100vw - 82px)", phone: "calc(100vw - 82px)" },
  desktop: "(min-width: 768px) 30vw, 60vw",
  phone: "(min-width: 768px) 8vw, 16vw",
};

/**
 * Секція «Мої роботи» на головній (docs/homepage.md, `work`): перші два опубліковані дизайн-кейси й посилання на /work,
 * а коли є кейси автоматизації (`automation`) – ще й рядок із посиланням на /automation.
 * 375 – картки одна під одною, з 768 – дві поруч; висота однакова всюди. Кейсів немає – немає й секції.
 * Обкладинки – lazy: вони нижче першого екрана й не мають його сповільнювати.
 */
export function FeaturedWork({ cases, automation = false }: { cases: CaseCardData[]; automation?: boolean }) {
  if (cases.length === 0) return null;

  return (
    <Section id="work" labelledBy="work-title" tone="cabinet" className="flex flex-col gap-6 lg:gap-8">
      <SectionHeading id="work-title">{uiText.work.title}</SectionHeading>
      <div className="flex flex-col gap-4 md:gap-6">
        <ul role="list" className="grid auto-rows-fr gap-4 md:grid-cols-2 md:gap-6">
          {cases.map(({ title, summary, href, ...cover }) => (
            <li key={href} data-reveal="card" className="flex min-w-0">
              <WorkCard
                title={title}
                description={summary}
                href={href}
                media={<CaseCover {...cover} sizes={sizes} />}
                action={uiText.common.readCase}
                className="w-full"
              />
            </li>
          ))}
        </ul>
        <div data-reveal="text">
          <p>
            <WorkLink href="/work">{uiText.work.all}</WorkLink>
          </p>
          {automation && <AutomationNote />}
        </div>
      </div>
    </Section>
  );
}
