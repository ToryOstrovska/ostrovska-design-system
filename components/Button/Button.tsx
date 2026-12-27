"use client";

import Link from "next/link";
import "./Arrow.css";
import "./Button.css";
import {
  useId,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useHref } from "@/i18n/client";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

interface ButtonCommonProps {
  /** Текст кнопки. Коротке дієслово: «Написати мені», «Дивитись кейс». */
  children: ReactNode;
  /** `primary` — головна дія екрана (заливка `action`), `secondary` — другорядна (без заливки, межа `ink-muted`). */
  variant?: ButtonVariant;
  /** `md` — звичайна, `lg` — велика (перший екран, головний заклик). */
  size?: ButtonSize;
  /**
   * Вимикає кнопку через `aria-disabled`, а не атрибут `disabled`:
   * кнопка лишається у фокусі, читач екрана її озвучує, а натискання нічого не робить.
   * Вимкнене посилання втрачає `href`, тож нікуди не веде.
   */
  disabled?: boolean;
  /**
   * Пояснення, чому кнопка вимкнена. Показується під кнопкою лише у вимкненому стані
   * і звʼязане з нею через `aria-describedby`.
   */
  disabledHint?: string;
  /**
   * Стан «надсилається» (лише для кнопки без `href`): кнопка отримує `aria-disabled` і `aria-busy`,
   * лишається у фокусі, натискання ігнорує (і відправку форми теж), а замість `children` показує `loadingText`.
   */
  loading?: boolean;
  /** Текст на кнопці під час `loading`, наприклад «Надсилаю…». Без нього лишається `children`. */
  loadingText?: ReactNode;
  className?: string;
}

/** Без `href` — звичайна кнопка `<button>`. */
export type ButtonAsButtonProps = ButtonCommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonCommonProps> & {
    href?: undefined;
  };

/** З `href` — посилання (`next/link`) з тими самими стилями й станами. */
export type ButtonAsLinkProps = ButtonCommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonCommonProps | "href"> & {
    /** Куди веде посилання: сторінка (`/about`) або якір на секцію (`#cases`). */
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const base =
  "button inline-flex items-center justify-center gap-2 rounded-control border-2 font-sans text-button " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

// Робочі стани: default і hover. Окремого токена для hover немає, тому hover — ті самі токени
// з прозорістю: основна світлішає (action на 85 %), другорядна отримує легку заливку ink на 5 %
// і межу ink.
const variants: Record<ButtonVariant, string> = {
  primary: "bg-action border-action text-canvas cursor-pointer hover:bg-action/85 hover:border-action/85",
  secondary: "bg-canvas border-ink-muted text-ink cursor-pointer hover:bg-ink/5 hover:border-ink",
};

// Вимкнений стан однаковий для обох варіантів: без заливки, приглушений текст, пунктирна межа.
const disabledStyle = "bg-canvas border-ink-muted border-dashed text-ink-muted cursor-not-allowed";

// Стан Loading (макет: «Тип=Primary, Стан=Loading»): приглушена заливка без межі й текст ink-muted.
// Окремого токена action/disabled немає, тому заливка — ink на 10 % (прозорість токена для стану).
const loadingStyle = "bg-ink/10 border-transparent text-ink-muted cursor-progress";

/**
 * Кнопка дизайн-системи. Два варіанти (основна й другорядна), два розміри,
 * стани default, hover, focus і disabled. З `href` рендериться як посилання (`next/link`)
 * з тим самим виглядом. Будується лише з токенів `@theme`.
 */
export function Button(props: ButtonProps) {
  const hintId = useId();
  // Спільні пропси забираємо одразу; решта — атрибути <a> або <button>.
  const {
    children,
    variant = "primary",
    size = "md",
    disabled = false,
    disabledHint,
    loading = false,
    loadingText,
    className,
    href: address,
    "aria-describedby": ariaDescribedBy,
    ...rest
  } = props;
  const localize = useHref();
  const href = address && localize(address);
  const showHint = disabled && Boolean(disabledHint);

  // Loading має сенс лише для кнопки: посилання форму не надсилає.
  const isLoading = loading && !href;
  const classes = [base, sizes[size], disabled ? disabledStyle : isLoading ? loadingStyle : variants[variant], className]
    .filter(Boolean)
    .join(" ");
  const describedBy =
    [ariaDescribedBy, showHint ? hintId : null].filter(Boolean).join(" ") || undefined;

  let control: ReactNode;

  // Порожній href (наприклад, очищене поле в Controls) — теж кнопка.
  if (href) {
    const { onClick, ...anchorRest } = rest as Omit<ButtonAsLinkProps, keyof ButtonCommonProps | "href">;

    if (disabled) {
      // Вимкнене посилання: без href нікуди не веде, але лишається у фокусі (tabIndex 0)
      // і озвучується як посилання з aria-disabled.
      control = (
        <a
          {...anchorRest}
          role="link"
          tabIndex={0}
          aria-disabled="true"
          aria-describedby={describedBy}
          onClick={(event: MouseEvent<HTMLAnchorElement>) => event.preventDefault()}
          className={classes}
        >
          {children}
        </a>
      );
    } else if (href.startsWith("#") || (anchorRest.download !== undefined && anchorRest.download !== false)) {
      // Звичайний <a> без prefetch, вигляд той самий:
      // - файл для завантаження (download, напр. PDF): next/link підвантажив би його як сторінку
      //   (запит ?_rsc=… і 404 у консолі);
      // - якір на цій сторінці (#contact): next/link не прокручує, якщо роутер уже «на» цьому якорі,
      //   а людина тим часом пішла звичайним посиланням деінде. Браузер прокручує щоразу (плавно — з globals.css).
      control = (
        <a {...anchorRest} href={href} onClick={onClick} aria-describedby={describedBy} className={classes}>
          {children}
        </a>
      );
    } else {
      control = (
        <Link {...anchorRest} href={href} onClick={onClick} aria-describedby={describedBy} className={classes}>
          {children}
        </Link>
      );
    }
  } else {
    const {
      type = "button",
      onClick,
      ...buttonRest
    } = rest as Omit<ButtonAsButtonProps, keyof ButtonCommonProps | "href">;

    function handleClick(event: MouseEvent<HTMLButtonElement>) {
      if (disabled || isLoading) {
        // Блокуємо і дію, і відправку форми, якщо type="submit" (також під час надсилання).
        event.preventDefault();
        return;
      }
      onClick?.(event);
    }

    control = (
      <button
        {...buttonRest}
        type={type}
        aria-disabled={disabled || isLoading || undefined}
        aria-busy={isLoading || undefined}
        aria-describedby={describedBy}
        onClick={handleClick}
        className={classes}
      >
        {isLoading && loadingText ? loadingText : children}
      </button>
    );
  }

  if (!showHint) return control;

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {control}
      <span id={hintId} className="text-small text-ink-muted">
        {disabledHint}
      </span>
    </span>
  );
}
