# Impressum і Datenschutz

Адреси: `/impressum` і `/datenschutz`. Макета немає: вигляд — за сторінкою «Про мене».
Тексти затверджує Вікторія. Джерело — самі компоненти `Impressum.tsx` і `Datenschutz.tsx` (`src/components/sections/`): адресу й тексти в документацію не дублюємо. Тексти не перефразовуй; мовні версії змінюй разом.

Шапка й футер — спільні для всіх сторінок: [docs/layout.md](layout.md). Посилання на обидві сторінки — у футері.

| Сторінка | `metadata.title` | Порядок мов |
| --- | --- | --- |
| `/impressum` | «Impressum — Вікторія Островська» | німецька (юридично чинна), під нею українська |
| `/datenschutz` | «Datenschutz — Вікторія Островська» | українська, під нею німецька |

## Секції

| Сторінка | Секція | id | Компонент |
| --- | --- | --- | --- |
| `/impressum` | Німецька версія, `lang="de"` | `impressum-de` | `ImpressumDe` |
| `/impressum` | Українська версія | `impressum-uk` | `ImpressumUk` |
| `/datenschutz` | Українська версія | `datenschutz-uk` | `DatenschutzUk` |
| `/datenschutz` | Німецька версія, `lang="de"` | `datenschutz-de` | `DatenschutzDe` |

Розділи всередині версії теж мають `id`, на них можна дати посилання:

- `/impressum`: `impressum-de-kontakt`, `impressum-de-bildnachweise`, `impressum-uk-contacts`, `impressum-uk-images`;
- `/datenschutz`: `datenschutz-uk-…` і `datenschutz-de-…` з однаковими закінченнями — `controller`, `summary`, `hosting`, `form`, `email`, `storage`, `fonts`, `rights`, `encryption`, `changes`.

## Вигляд

Спільні частини — `src/components/sections/Legal.tsx` (`LegalVersion`, `LegalPart`, `LegalMail`, `LegalContactLink`).

- **Фон** — однотонний `canvas`, без клітинки й зірочок: довгий текст ([layout.md, «Клітинка»](layout.md#клітинка)).
- **Колонка** — до 760 px, токен `max-w-form`, від лівого краю контенту, як текст на /about. На 375 і 768 — уся ширина контенту.
- **Заголовок версії** — `SectionHeading`, як на /about: перша версія — `h1` сторінки, друга — `h2`.
- **Заголовки розділів** — вигляд `h3` з /about (16 / 600, з 768 — 20 / 400). Рівень — на один нижче за заголовок версії: `h2` у першій, `h3` у другій, тож рівні не перестрибують.
- **Мʼякий перенос** (`&shy;`) у «Datenschutzerklärung» в заголовках: на 375 слово ширше за колонку.
- **Нерозривний пробіл** (`&nbsp;`) після «§», «ст.», «Art.»: номер не відривається від знака.
- Німецькі назви в українському тексті — у `<span lang="de">`.
- Пошта — `mailto:`, сторінка з формою — `next/link` на `/contact`. На /impressum це окремі рядки з проміжком 8, зона натискання від 24 px (`py-2`, проп `row`); на /datenschutz пошта стоїть у реченні, без відступів.

## Коли оновлювати

Текст /datenschutz описує те, що робить код. Змінюєш щось із цього — спершу узгодь новий текст з Вікторією:

- сховище браузера (зараз лише `theme` у localStorage, після кліку) або cookies;
- аналітику чи інші сторонні сервіси (зараз немає; відео Vimeo або Loom у кейсі — теж сторонній сервіс, хоч і вантажиться лише після натискання);
- хостинг (Vercel), надсилання листів (Resend), поля форми;
- шрифти (зараз із цього ж сервера: на сайті через `next/font`, у /storybook — `.storybook/self-hosted-fonts.ts`);
- гру з рейтингом на /play.
