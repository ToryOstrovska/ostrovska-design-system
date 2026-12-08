import { Button } from "@/components/Button/Button";
import { NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { Section, SectionHeading } from "./Section";

/**
 * Заклик наприкінці /about: заголовок, текст і дві кнопки. Тексти — дослівно з docs/about.md, розділ about-cta.
 * «Написати мені» веде на форму головної (`/#contact`), поки немає сторінки /contact.
 * 375 — кнопки на всю ширину одна під одною; з 768 — у рядок.
 */
export function AboutCta() {
  return (
    <Section id="about-cta" labelledBy="about-cta-title" tone="transparent" className="flex flex-col gap-6 md:gap-8">
      <SectionHeading id="about-cta-title">Давайте знайомитись</SectionHeading>
      <p className="max-w-240 text-body text-ink">
        Розкажіть про свій проєкт або задачу, відповім протягом двох робочих днів. Про дизайн, навчання і життя пишу в
        LinkedIn.
      </p>
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
        <Button size="lg" href="/#contact" className="w-full md:w-auto">
          Написати мені
        </Button>
        <Button
          size="lg"
          variant="secondary"
          href="https://www.linkedin.com/in/viktoriia-ostrovska-designer"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto"
        >
          <span>
            Мій LinkedIn <span aria-hidden="true" className="arrow-nudge">↗</span>
            <NewTabHint />
          </span>
        </Button>
      </div>
    </Section>
  );
}
