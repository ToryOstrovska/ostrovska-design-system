import iconArrow from "@/assets/icon-arrow-up-right.svg";
import iconBehance from "@/assets/icon-behance.svg";
import iconLinkedIn from "@/assets/icon-linkedin.svg";
import iconMail from "@/assets/icon-mail.svg";
import iconTelegram from "@/assets/icon-telegram.svg";
import iconWhatsapp from "@/assets/icon-whatsapp.svg";
import "@/components/Button/Arrow.css";
import { PageLink } from "@/components/PageLink/PageLink";
import { Icon, NewTabHint } from "@/components/SocialLinks/SocialLinks";
import { getText } from "@/i18n/server";
import type { Lang } from "@/lib/i18n";
import { CopyEmailButton } from "./CopyEmailButton";
import { NoWrap } from "./NoWrap";

const EMAIL = "viktoriiaostrovskade@gmail.com";
const ADDRESS_ID = "contact-email-address";

/** Адреси — з docs/contact.md, розділ contact-channels; «Пошта» й опис Behance — у словнику. */
/** `enabled: false` — картку сховано. WhatsApp вимкнено до активації імені користувача. */
const allChannels = (text: { email: string; behance: string }): { label: string; text: string; href: string; icon: { src: string }; textId?: string; enabled?: boolean }[] => [
  {
    label: "LinkedIn",
    text: "in/viktoriia-ostrovska-designer",
    href: "https://www.linkedin.com/in/viktoriia-ostrovska-designer",
    icon: iconLinkedIn,
  },
  { label: text.email, text: EMAIL, href: `mailto:${EMAIL}`, icon: iconMail, textId: ADDRESS_ID },
  { label: "Telegram", text: "@Viktoriia_Ostrovska", href: "https://t.me/Viktoriia_Ostrovska", icon: iconTelegram },
  { label: "WhatsApp", text: "@viktoriiaostrovska", href: "https://wa.me/viktoriiaostrovska", icon: iconWhatsapp, enabled: false },
  {
    label: "Behance",
    text: text.behance,
    href: "https://www.behance.net/viktoriiaostrovska",
    icon: iconBehance,
  },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Канали звʼязку на /contact: панель «Відкрита до роботи», картки-посилання й кнопка «Скопіювати пошту».
 * 375 — картки одним списком з лініями; 768 — сітка в 2 колонки однакової висоти, 4 картки 2×2 (непарна остання — на всю ширину); з 1024 — ліва колонка 304 (форма поруч вміщує кнопку в один рядок), з 1440 — 480, картки в стовпчик.
 */
export function ContactChannels({ lang }: { lang: Lang }) {
  const text = getText(lang, "contact").channels;
  const channels = allChannels(text).filter((c) => c.enabled !== false);

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-title"
      data-reveal="text"
      className="flex flex-col gap-6 lg:w-76 lg:shrink-0 lg:gap-4 xl:w-120"
    >
      <h2 id="contact-channels-title" className="sr-only">
        {text.title}
      </h2>

      <div className="flex flex-col items-start gap-2 rounded-card bg-decor-stone-soft p-6 lg:p-4 xl:p-6">
        <h3 className="flex items-center gap-2 text-body font-semibold text-ink">
          <span aria-hidden="true" className="size-2.5 shrink-0 bg-decor-stone" />
          {text.openTitle}
        </h3>
        <p className="text-body text-ink-muted">
          <NoWrap>{text.openText}</NoWrap>
        </p>
        {/* ink, а не accent: у світлій темі accent на decor-stone-soft — 4,1:1, замало для тексту 14 px. */}
        <PageLink
          href="/about"
          className={`group py-1 text-small font-semibold text-ink ${focusRing}`}
        >
          <span className="underline underline-fade decoration-1 underline-offset-4 group-hover:decoration-2">{text.openLink}</span>{" "}
          <span aria-hidden="true" className="arrow-nudge">
            →
          </span>
        </PageLink>
      </div>

      <ul className="grid divide-y divide-line rounded-card border border-line bg-surface md:auto-rows-fr md:grid-cols-2 md:gap-3 md:divide-y-0 md:border-0 md:bg-transparent lg:grid-cols-1">
        {channels.map(({ label, text, href, icon, textId }) => {
          const external = !href.startsWith("mailto:");
          return (
            // Якщо карток непарна кількість, на 768 остання на всю ширину; з 1024 — стовпчик.
            <li key={label} className="md:last:odd:col-span-2 lg:last:odd:col-span-1">
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group flex h-full items-center gap-3 rounded-card p-4 text-ink transition-fade md:border md:border-line md:bg-surface md:hover:border-ink-muted md:active:border-ink ${focusRing}`}
              >
                <Icon src={icon.src} size={20} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-body font-semibold decoration-2 underline-offset-4 underline-reveal group-hover:decoration-current">
                    {label}
                  </span>{" "}
                  <span id={textId} className="text-small wrap-anywhere text-ink-muted">
                    {text}
                  </span>
                </span>
                {external && (
                  <>
                    <Icon src={iconArrow.src} size={16} className="arrow-nudge" />
                    <NewTabHint />
                  </>
                )}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col">
        <CopyEmailButton email={EMAIL} addressId={ADDRESS_ID} />
      </div>
    </section>
  );
}
