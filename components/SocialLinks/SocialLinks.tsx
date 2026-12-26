import iconArrow from "@/assets/icon-arrow-up-right.svg";
import "@/components/Button/Arrow.css";
import iconBehance from "@/assets/icon-behance.svg";
import iconLinkedIn from "@/assets/icon-linkedin.svg";
import iconMail from "@/assets/icon-mail.svg";
import iconTelegram from "@/assets/icon-telegram.svg";
import iconWhatsapp from "@/assets/icon-whatsapp.svg";
import { uiText } from "@/lib/ui-text";

/** Адреси — з docs/layout.md, розділ footer. */
/** `enabled: false` — канал сховано з усіх місць. WhatsApp вимкнено до активації імені користувача. */
const allLinks: { label: string; href: string; icon: { src: string }; enabled?: boolean }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viktoriia-ostrovska-designer", icon: iconLinkedIn },
  { label: "Email", href: "mailto:viktoriiaostrovskade@gmail.com", icon: iconMail },
  { label: "Behance", href: "https://www.behance.net/viktoriiaostrovska", icon: iconBehance },
  { label: "Telegram", href: "https://t.me/Viktoriia_Ostrovska", icon: iconTelegram },
  { label: "WhatsApp", href: "https://wa.me/viktoriiaostrovska", icon: iconWhatsapp, enabled: false },
];

const links = allLinks.filter((l) => l.enabled !== false);

/** Вигляд посилання, 48 px заввишки. Спільний із посиланнями на сторінки у футері; колір контуру фокусу додає місце. */
export const linkClass =
  "inline-flex min-h-12 items-center gap-2 text-button decoration-2 underline-offset-4 underline-reveal hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  /** На смузі `bg-ink`: 375 — ряди по два (непарна остання стає посередині), з 768 — один рядок із переносом. Посилання 48 px, з `lg` — 24. Контур фокусу `canvas`. */
  footer: {
    list: "grid grid-cols-2 gap-x-6 md:flex md:flex-wrap md:gap-x-6 md:gap-y-2",
    item: "odd:justify-self-end even:justify-self-start last:odd:col-span-2 last:odd:justify-self-center md:last:odd:col-span-1",
    link: "lg:min-h-6 focus-visible:outline-canvas",
  },
  /** На фоні `canvas` (мобільне меню): ліворуч, з переносом, кожне посилання 48 px. Контур фокусу `accent`. */
  menu: {
    list: "flex flex-wrap gap-x-6",
    item: "",
    link: "focus-visible:outline-accent",
  },
} as const;

export interface SocialLinksProps {
  /** Де стоять посилання: на темній смузі футера (`footer`) чи в мобільному меню (`menu`). */
  variant?: keyof typeof variants;
  /** Додаткові класи на `<ul>`. */
  className?: string;
}

/** Іконка з `assets/icon-*.svg`: 20 — канал, 16 — стрілка. Колір — від тексту. Спільна з картками на /contact. */
export function Icon({ src, size, className = "" }: { src: string; size: 16 | 20; className?: string }) {
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={`shrink-0 ${size === 20 ? "size-5" : "size-4"} ${className}`.trim()} aria-hidden="true">
      <use href={`${src}#icon`} />
    </svg>
  );
}

/** Підказка для скрінрідера в посиланнях із `target="_blank"`. */
export function NewTabHint() {
  return <span className="sr-only">{uiText.common.newTab}</span>;
}

/**
 * Соцмережі й пошта: LinkedIn, Email, Behance, Telegram (WhatsApp вимкнено прапорцем `enabled: false`). Іконка, назва текстом, стрілка ↗.
 * Зовнішні посилання — у новій вкладці, пошта (`mailto:`) — ні. Колір тексту — від батьківського елемента.
 */
export function SocialLinks({ variant = "footer", className }: SocialLinksProps) {
  const styles = variants[variant];
  return (
    <ul className={[styles.list, className].filter(Boolean).join(" ")}>
      {links.map(({ label, href, icon }) => {
        const external = !href.startsWith("mailto:");
        return (
          <li key={label} className={styles.item || undefined}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`${linkClass} ${styles.link}`}
            >
              <Icon src={icon.src} size={20} />
              {label}
              <Icon src={iconArrow.src} size={16} className="arrow-nudge" />
              {external && <NewTabHint />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
