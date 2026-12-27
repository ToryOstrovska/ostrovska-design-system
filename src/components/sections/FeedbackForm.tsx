"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/Button/Button";
import { Checkbox } from "@/components/Checkbox/Checkbox";
import { ErrorSummary } from "@/components/ErrorSummary/ErrorSummary";
import { FormField } from "@/components/FormField/FormField";
import { RadioChips } from "@/components/RadioChips/RadioChips";
import { cleanText, countCharacters } from "@/lib/form";
import {
  CONSENT_TEXT,
  FEEDBACK_FIELDS,
  FEEDBACK_MAX_LENGTH,
  FEEDBACK_MIN_LENGTH,
  readFeedbackForm,
  RELATIONS,
  validateFeedback,
  type FeedbackField,
  type FeedbackValues,
} from "@/lib/feedback-form";
import { sendFeedback } from "@/lib/send-feedback";
import sticker from "@/src/assets/fox-sticker-love.png";
import { FormFailure, formCard, formLink, formText, NoScriptNote, TrapField } from "./FormParts";
import { SectionHeading } from "./Section";
import { useFormSubmit } from "./useFormSubmit";

/** Тексти — з docs/feedback.md (звертання «ви»). Помилки й текст згоди — lib/feedback-form.ts. */
const TEXT = {
  title: "Залишити відгук",
  lead: "Відгук з’явиться на сайті після мого підтвердження. Дякую за ваш час!",
  name: { label: "Ім’я та прізвище", placeholder: "Олена Коваль" },
  position: { label: "Посада і компанія", placeholder: "Product Manager, Shop.ua" },
  email: {
    label: "Ваша пошта",
    placeholder: "name@company.com",
    hint: "На сайті не показую. Потрібна, щоб уточнити щось або прибрати відгук.",
  },
  relation: "Ми працювали разом як",
  relationOther: { label: "Напишіть, як саме", placeholder: "Наприклад: разом навчались" },
  message: {
    label: "Відгук",
    placeholder: "Що було корисним у спільній роботі?",
    hint: `Від ${FEEDBACK_MIN_LENGTH} до ${FEEDBACK_MAX_LENGTH} символів`,
  },
  privacy: "Політика конфіденційності",
  submit: "Надіслати відгук",
  cancel: "Скасувати",
  failureTitle: "Відгук не надіслався",
  successTitle: "Дякую за відгук!",
  successText:
    "Я перегляну його й опублікую на сайті протягом кількох днів. Якщо треба буде щось уточнити, напишу на вашу пошту.",
  stickerAlt: "Лисичка тримає серце, малюнок Тоші",
} as const;

/** id полів: на них ведуть label for, aria-describedby і посилання зі зведення помилок. */
const fieldId = (field: FeedbackField) => `feedback-${field}`;

export interface FeedbackFormProps {
  /** Імітувати збій сервера без запиту (історія «Збій» у Storybook). На сторінці не передається. */
  simulateFailure?: boolean;
  /** Початкові значення полів (історії Storybook). На сторінці не передається. */
  defaultValues?: Partial<FeedbackValues>;
}

/**
 * Форма відгуку, уся картка сторінки /feedback разом із `h1` (docs/feedback.md). Перевірки — lib/feedback-form.ts,
 * стани, фокус і подвійне натискання — useFormSubmit, спільний із формою заявки. Лист іде Вікторії, на сайт нічого не потрапляє саме.
 * Успіх — картка «Дякую» замість форми, фокус на її заголовку.
 */
export function FeedbackForm({ simulateFailure = false, defaultValues = {} }: FeedbackFormProps) {
  const [relation, setRelation] = useState(defaultValues.relation ?? "");
  const [length, setLength] = useState(() => countCharacters(cleanText(defaultValues.message)));
  const { errors, status, handleSubmit, summaryRef, failureRef, successRef } = useFormSubmit<FeedbackField, HTMLHeadingElement>({
    validate: (formData) => validateFeedback(readFeedbackForm(formData)),
    send: (formData) => sendFeedback(formData, { simulateFailure }),
  });

  if (status === "success") {
    return (
      <div className={`${formCard} mx-auto w-full max-w-status items-center text-center`}>
        <Image src={sticker} alt={TEXT.stickerAlt} sizes="220px" className="size-32 md:size-55" />
        <h1
          ref={successRef}
          tabIndex={-1}
          className="font-display text-heading-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:text-heading"
        >
          {TEXT.successTitle}
        </h1>
        <p className="text-body text-pretty text-ink-muted">{TEXT.successText}</p>
        <div className="grid w-full gap-3 md:grid-cols-2">
          <Button href="/">На головну</Button>
          <Button href="/work" variant="secondary">
            Мої роботи
          </Button>
        </div>
      </div>
    );
  }

  /** Спільні пропси поля: id, назва, помилка. */
  const field = (name: FeedbackField) => ({
    id: fieldId(name),
    name,
    error: Boolean(errors[name]),
    errorMessage: errors[name],
  });

  const summaryItems = FEEDBACK_FIELDS.filter((name) => errors[name]).map((name) => ({
    fieldId: fieldId(name),
    message: errors[name] as string,
  }));

  return (
    <div className={formCard}>
      <div className="flex flex-col gap-2">
        <SectionHeading id="feedback-title" headingLevel={1}>
          {TEXT.title}
        </SectionHeading>
        <p className="text-body text-pretty text-ink-muted">{TEXT.lead}</p>
      </div>

      <NoScriptNote />

      {status === "error" ? <FormFailure ref={failureRef} title={TEXT.failureTitle} /> : null}

      <ErrorSummary ref={summaryRef} title={formText.summaryTitle} errors={summaryItems} headingLevel={2} />

      <form method="post" noValidate onSubmit={handleSubmit} aria-labelledby="feedback-title" className="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2 md:gap-4">
          <FormField {...field("name")} {...TEXT.name} autoComplete="name" required defaultValue={defaultValues.name} />
          <FormField
            {...field("position")}
            {...TEXT.position}
            autoComplete="organization-title"
            required
            defaultValue={defaultValues.position}
          />
        </div>

        <FormField
          {...field("email")}
          {...TEXT.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          defaultValue={defaultValues.email}
        />

        <RadioChips
          {...field("relation")}
          legend={TEXT.relation}
          options={RELATIONS}
          value={relation}
          onChange={setRelation}
          required
        />

        {relation === "other" ? (
          <FormField
            {...field("relationOther")}
            {...TEXT.relationOther}
            autoComplete="off"
            required
            defaultValue={defaultValues.relationOther}
          />
        ) : null}

        <FormField
          multiline
          {...field("message")}
          {...TEXT.message}
          rows={5}
          autoComplete="off"
          required
          counter={{ value: length, max: FEEDBACK_MAX_LENGTH }}
          defaultValue={defaultValues.message}
          onChange={(event) => setLength(countCharacters(cleanText(event.target.value)))}
        />

        <div className="flex flex-col items-start gap-2">
          <Checkbox {...field("consent")} label={CONSENT_TEXT} value="yes" required defaultChecked={defaultValues.consent} />
          {/* Під текстом згоди, а не під галочкою: 24 px квадрат + 12 px проміжок. */}
          <Link href="/datenschutz" className={`ml-9 inline-flex min-h-6 items-center text-small ${formLink}`}>
            {TEXT.privacy}
          </Link>
        </div>

        <TrapField />

        <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
          <Button type="submit" loading={status === "sending"} loadingText={formText.sending} className="w-full md:w-auto">
            {TEXT.submit}
          </Button>
          <Link href="/" className={`inline-flex min-h-11 items-center px-2 text-button ${formLink}`}>
            {TEXT.cancel}
          </Link>
        </div>
      </form>
    </div>
  );
}
