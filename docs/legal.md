# Impressum і Datenschutz

Одна мова на сторінку: українська — `/impressum` і `/datenschutz`, німецька — `/de/impressum` і `/de/datenschutz`, англійська — `/en/impressum` і `/en/datenschutz`. Колишні адреси (`/impressum/de` тощо) перенаправляють на нові за один крок (308, `next.config.ts`). Макета немає: вигляд — за сторінкою «Про мене».
Тексти затверджує Вікторія. Джерело — самі компоненти `Impressum.tsx` і `Datenschutz.tsx` (`src/components/sections/`): адресу й тексти в документацію не дублюємо. Тексти не перефразовуй; мовні версії змінюй разом: розділи трьома мовами збігаються за кількістю, номерами й закінченнями `id`. Англійська — переклад із німецької; закони в ній з німецькими назвами, поруч GDPR: «Art. 6(1)(f) GDPR (DSGVO)».

Шапка й футер — спільні для всіх сторінок: [docs/layout.md](layout.md). Посилання на обидві сторінки — у футері; на політику — ще й у формах заявки та відгуку (`PrivacyLink`).

| Адреса | Заголовок `h1` | Компонент |
| --- | --- | --- |
| `/impressum` | Правова інформація (Impressum) | `ImpressumUk` |
| `/de/impressum` | Impressum | `ImpressumDe` |
| `/en/impressum` | Legal Notice (Impressum) | `ImpressumEn` |
| `/datenschutz` | Політика конфіденційності | `DatenschutzUk` |
| `/de/datenschutz` | Datenschutzerklärung | `DatenschutzDe` |
| `/en/datenschutz` | Privacy Policy | `DatenschutzEn` |

«Юридично чинна – німецька версія» з посиланням на німецьку версію тієї самої сторінки стоїть в українській та англійській версіях: в Impressum — на початку, у політиці — під датою редакції. У німецькій рядка немає.

Розділ `feedback` і текст згоди у формі відгуку (`consent`, [i18n/uk/feedback.ts](../i18n/uk/feedback.ts)) мають називати ті самі дані: змінюєш одне — зміни й друге.

## Мови

Title і description — [lib/legal.ts](../lib/legal.ts), список мов — [lib/i18n.ts](../lib/i18n.ts). Як влаштовано мови всього сайту — [i18n.md](i18n.md).

- **Title** — «{заголовок} – Вікторія Островська», німецькою й англійською — «… – Viktoriia Ostrovska». `x-default` — українська.
- **`lang`** — на `<html>` (сервер, свій layout у кожної мови) і на `<main>`. Поки словник мови порожній, шапка й футер на німецькій та англійській сторінках лишаються українськими, з `lang="uk"`.
- **Нова мова** — мова в `lib/i18n.ts`, тексти в `lib/legal.ts`, компоненти й сторінки в `app/<мова>/`.

## Розділи

Секція сторінки має `id` `impressum-<мова>` або `datenschutz-<мова>`. Розділи всередині теж мають `id`, на них можна дати посилання:

- Impressum: `impressum-de-kontakt`, `impressum-de-bildnachweise`, `impressum-uk-contacts`, `impressum-uk-images`, `impressum-en-contact`, `impressum-en-images`;
- Datenschutz, 12 розділів: `datenschutz-<мова>-…` з закінченнями `controller`, `summary`, `hosting`, `form`, `feedback`, `email`, `video`, `storage`, `fonts`, `rights`, `encryption`, `changes`. На розділ 7 (`video`) посилаються за номером розділи 2 і 8: змінюєш нумерацію — онови й їх, трьома мовами. На `datenschutz-uk-video` веде посилання з віконця «i» під відео (`VideoInfo`).

## Вигляд

Спільні частини — `src/components/sections/Legal.tsx` (`LegalPage`, `LegalPart`, `LegalMail`, `LegalContactLink`, `LegalGermanLink`, `LegalExternalLink`).

- **Вибір мови** — над заголовком: Українська, Deutsch, English. Звичайні посилання (`<nav>`, без JavaScript) у вигляді чипів `RadioChips` (`chipShape`), 40 px заввишки; поточна — `bg-action` з галочкою й `aria-current="page"`; у кожного `lang` і `hreflang`. На 360 усі три в одному рядку.
- **Фон** — однотонний `canvas`, без клітинки й зірочок: довгий текст ([layout.md, «Клітинка»](layout.md#клітинка)).
- **Колонка** — до 760 px, токен `max-w-form`, від лівого краю контенту, як текст на /about. На 375 і 768 — уся ширина контенту.
- **Заголовок** — `SectionHeading`, `h1`, як на /about.
- **Заголовки розділів** — `h2`, вигляд `h3` з /about (16 / 600, з 768 — 20 / 400).
- **Мʼякий перенос** (`&shy;`) у заголовку «Datenschutzerklärung»: на телефоні слово ширше за колонку. Решта слів на 360 вміщується.
- **Нерозривний пробіл** (`&nbsp;`) після «§», «ст.», «Art.»: номер не відривається від знака.
- Німецькі назви й адреси в українському та англійському тексті — у `<span lang="de">`.
- Пошта — `mailto:`, сторінка з формою — `PageLink` на `/contact` (сам додає мову сторінки). На /impressum це окремі рядки з проміжком 8, зона натискання від 24 px (`py-2`, проп `row`); на /datenschutz пошта стоїть у реченні, без відступів. Політики Vimeo й Atlassian — `LegalExternalLink`: теж у реченні, у тій самій вкладці.

## Коли оновлювати

Текст /datenschutz описує те, що робить код. Змінюєш щось із цього — спершу узгодь новий текст з Вікторією:

- сховище браузера (зараз лише `theme` у localStorage, після кліку) або cookies (сам сайт для відвідувачів їх не ставить; Vimeo й Loom можуть, після запуску відео);
- аналітику чи інші сторонні сервіси (аналітики немає; відео Vimeo і Loom описує розділ 7);
- відео в кейсах: інший сервіс, завантаження без натискання, запамʼятовування згоди, параметр `dnt` у Vimeo ([lib/video-embed.ts](../lib/video-embed.ts)), напис кнопки «Дивитися демо» (він є в тексті розділу 7);
- хостинг (Vercel), надсилання листів (Resend), поля форми заявки й форми відгуку, що саме з відгуку видно на сайті;
- сервіси, на які ведуть посилання (LinkedIn, Behance, Telegram, Figma, Notion, DOU);
- шрифти (зараз із цього ж сервера: на сайті через `next/font`, у /storybook — `.storybook/self-hosted-fonts.ts`);
- рейтинг у грі на /play (сама гра нічого не зберігає й не надсилає, тож у тексті її немає).
