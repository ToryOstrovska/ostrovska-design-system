import { LegalGermanLink, LegalMail, LegalPage, LegalPart } from "./Legal";

/** Змінюєш текст однією мовою — зміни й іншими: розділи збігаються за номерами й закінченнями id. */
export function DatenschutzUk() {
  return (
    <LegalPage page="datenschutz" lang="uk" title="Політика конфіденційності">
      <p>
        Редакція: грудень 2026
        <br />
        Юридично чинна – <LegalGermanLink page="datenschutz">німецька версія</LegalGermanLink>.
      </p>
      <LegalPart id="datenschutz-uk-controller" title="1. Хто відповідає за дані">
        <p>
          Вікторія Островська (Viktoriia Ostrovska), <span lang="de">Ostrower Straße 10, 99734 Nordhausen</span>,
          Німеччина. Пошта: <LegalMail />
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-summary" title="2. Коротко">
        <p>
          Це сайт-портфоліо. Я обробляю персональні дані лише тоді, коли без них сайт не працює або коли ви самі
          пишете мені. Аналітики, трекерів і реклами на сайті немає. Cookies для відвідувачів сайт не використовує.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-hosting" title="3. Хостинг: Vercel">
        <p>
          Сайт розміщено у Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, США. Коли ви відкриваєте
          сторінку, Vercel технічно отримує й коротко зберігає в журналах сервера IP-адресу, дату й час, адресу
          сторінки, браузер і систему, сторінку, з якої ви прийшли. Це потрібно, щоб показати сайт і захистити його
          від атак. Підстава: ст.&nbsp;6 (1) (f) DSGVO – законний інтерес у стабільній і безпечній роботі сайту.
          Vercel сертифіковано за EU-U.S. Data Privacy Framework (ст.&nbsp;45 DSGVO), з Vercel діє договір про
          обробку даних (Data Processing Addendum). Журнали видаляються автоматично за короткий час.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-form" title="4. Форма заявки: Resend">
        <p>
          Якщо ви надсилаєте форму, я обробляю ваше ім’я, пошту й текст повідомлення, щоб відповісти вам. Лист
          доходить до мене через поштовий сервіс Resend (Plus Five Five, Inc., США). Підстава: ст.&nbsp;6 (1) (b) DSGVO,
          якщо ви питаєте про співпрацю, в інших випадках – ст.&nbsp;6 (1) (f) DSGVO (інтерес відповісти на звернення).
          Resend сертифіковано за EU-U.S. Data Privacy Framework, додатково діють стандартні договірні положення ЄС.
          Resend зберігає листи й журнали до 30 днів. Приховане поле у формі захищає її від ботів і не містить
          персональних даних. Ваше звернення я видаляю, коли питання вирішено і закон не вимагає його зберігати.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-feedback" title="5. Відгуки">
        <p>
          Якщо ви залишаєте відгук, я обробляю ваше ім’я, посаду, компанію, пошту, текст відгуку й те, як ми працювали
          разом. Форма надходить мені через Resend, як і форма заявки. На сайті я публікую відгук, ім’я, посаду,
          компанію і те, як ми працювали разом, лише за вашою згодою (ст.&nbsp;6 (1) (a) DSGVO). Пошту не публікую.
          Рекомендації з LinkedIn публікую теж лише за згодою автора. Згоду можна відкликати будь-коли: напишіть мені,
          і я приберу відгук. Обробка до відкликання лишається законною.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-email" title="6. Пошта й посилання">
        <p>
          Якщо ви пишете мені на пошту, я обробляю ваші дані так само (ст.&nbsp;6 (1) (b) або (f) DSGVO). Мою скриньку
          обслуговує Google (Gmail). LinkedIn, Behance, Telegram, Figma, Notion і DOU на сайті – звичайні посилання, їхній вміст не
          вбудовано. Правила цих сервісів діють лише після того, як ви на них перейдете.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-storage" title="7. Що зберігається у вашому браузері">
        <p>
          Для відвідувачів сайт cookies не використовує. Вони потрібні лише для входу в адмінку, якою користуюся тільки
          я. Коли ви перемикаєте тему (світла / темна), ваш вибір зберігається в
          localStorage браузера під ключем <code className="font-sans text-ink">theme</code>, щоб наступного разу
          сайт відкрився у вибраній темі. Запис відбувається лише після вашого натискання і потрібен саме для цієї
          функції (§&nbsp;25 (2) Nr. 2 TDDDG). Мені ці дані не передаються, видалити їх можна в налаштуваннях
          браузера. Бібліотека компонентів за адресою /storybook, щойно ви її відкриєте, зберігає в localStorage і
          sessionStorage браузера свої технічні налаштування (наприклад, яку історію ви переглядали останньою). Це
          потрібно для роботи самої бібліотеки (§&nbsp;25 (2) Nr. 2 TDDDG), мені ці дані не передаються.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-fonts" title="8. Шрифти">
        <p>
          Шрифти завантажуються з цього ж сервера. До Google Fonts чи інших сервісів сайт не звертається.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-rights" title="9. Ваші права">
        <p>
          Ви можете попросити доступ до своїх даних (ст.&nbsp;15 DSGVO), виправлення (ст.&nbsp;16), видалення (ст.&nbsp;17),
          обмеження обробки (ст.&nbsp;18), перенесення (ст.&nbsp;20) і заперечити проти обробки на підставі законного інтересу
          (ст.&nbsp;21). Достатньо написати на пошту вище. Ви також маєте право поскаржитися до наглядового органу,
          наприклад Уповноваженого з захисту даних Тюрингії: <span lang="de">Thüringer Landesbeauftragter für den
          Datenschutz und die Informationsfreiheit (TLfDI), Häßlerstraße 8, 99096 Erfurt</span>.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-encryption" title="10. Шифрування">
        <p>
          Сайт працює через HTTPS: дані між вашим браузером і сервером передаються зашифрованими.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-changes" title="11. Зміни">
        <p>
          Я оновлю цю сторінку, коли на сайті з’явиться щось нове, наприклад гра з рейтингом гравців.
        </p>
      </LegalPart>
    </LegalPage>
  );
}

export function DatenschutzDe() {
  return (
    // &shy; — мʼякий перенос: на телефоні слово Caveat 48 ширше за колонку.
    <LegalPage page="datenschutz" lang="de" title="Datenschutz&shy;erklärung">
      <p>Stand: Dezember 2026</p>
      <LegalPart id="datenschutz-de-controller" title="1. Verantwortliche">
        <p>
          Viktoriia Ostrovska, Ostrower Straße 10, 99734 Nordhausen, Deutschland. <span className="whitespace-nowrap">E-Mail:</span> <LegalMail />
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-summary" title="2. Überblick">
        <p>
          Diese Website ist ein Portfolio. Ich verarbeite personenbezogene Daten nur, soweit es für den Betrieb der
          Website nötig ist oder Sie mir schreiben. Es gibt keine Analyse- oder Tracking-Tools und keine Werbung.
          Für Besucherinnen und Besucher verwendet die Website keine Cookies.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-hosting" title="3. Hosting: Vercel">
        <p>
          Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf
          einer Seite verarbeitet Vercel technisch notwendige Daten in Server-Logs: IP-Adresse, Datum und Uhrzeit,
          aufgerufene Seite, Browser und Betriebssystem, Referrer. Das ist nötig, um die Website auszuliefern und vor
          Angriffen zu schützen. Rechtsgrundlage ist Art.&nbsp;6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem
          stabilen und sicheren Betrieb). Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert
          (Art.&nbsp;45 DSGVO); mit Vercel besteht ein Auftragsverarbeitungsvertrag (Data Processing Addendum). Die
          Logs werden nach kurzer Zeit automatisch gelöscht.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-form" title="4. Kontaktformular: Resend">
        <p>
          Wenn Sie das Formular absenden, verarbeite ich Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht, um Ihre
          Anfrage zu beantworten. Die Nachricht wird über den E-Mail-Dienst Resend (Plus Five Five, Inc., USA) an mich
          übermittelt. Rechtsgrundlage ist Art.&nbsp;6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage eine Zusammenarbeit betrifft,
          sonst Art.&nbsp;6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen). Resend ist nach
          dem EU-U.S. Data Privacy Framework zertifiziert; zusätzlich gelten EU-Standardvertragsklauseln. Resend
          speichert E-Mails und Protokolle bis zu 30 Tage. Ein verstecktes Feld schützt das Formular vor Spam-Bots und
          enthält keine personenbezogenen Daten. Ich lösche Ihre Anfrage, sobald sie erledigt ist und keine
          gesetzlichen Aufbewahrungspflichten bestehen.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-feedback" title="5. Bewertungen">
        <p>
          Wenn Sie eine Bewertung abgeben, verarbeite ich Ihren Namen, Ihre Position, Ihr Unternehmen, Ihre
          E-Mail-Adresse, den Text der Bewertung und die Art unserer Zusammenarbeit. Das Formular wird wie das
          Kontaktformular über Resend an mich übermittelt. Auf der Website veröffentliche ich die Bewertung, Ihren
          Namen, Ihre Position, Ihr Unternehmen und die Art unserer Zusammenarbeit nur mit Ihrer Einwilligung
          (Art.&nbsp;6 Abs. 1 lit. a DSGVO). Ihre E-Mail-Adresse veröffentliche ich nicht. Auch Empfehlungen aus
          LinkedIn veröffentliche ich nur mit Einwilligung der Verfasserin oder des Verfassers. Sie können Ihre
          Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen: Schreiben Sie mir, und ich entferne die
          Bewertung.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-email" title="6. E-Mail und Links">
        <p>
          Schreiben Sie mir per E-Mail, verarbeite ich Ihre Angaben ebenso (Art.&nbsp;6 Abs. 1 lit. b bzw. f DSGVO). Mein
          Postfach wird von Google (Gmail) betrieben. LinkedIn, Behance, Telegram, Figma, Notion und DOU sind einfache Links; Inhalte
          dieser Dienste sind nicht eingebettet. Deren Datenschutzbestimmungen gelten erst, wenn Sie einen Link
          anklicken.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-storage" title="7. Speicherung im Browser">
        <p>
          Für Besucherinnen und Besucher verwendet die Website keine Cookies. Sie sind nur für die Anmeldung im
          Verwaltungsbereich nötig, den ausschließlich ich nutze. Wenn Sie das Farbschema (hell / dunkel) wechseln, wird Ihre Wahl im
          localStorage Ihres Browsers unter dem Schlüssel „theme&quot; gespeichert, damit die Website beim nächsten
          Besuch im gewählten Schema erscheint. Die Speicherung erfolgt nur nach Ihrem Klick und ist für diese
          Funktion unbedingt erforderlich (§&nbsp;25 Abs. 2 Nr. 2 TDDDG). Die Daten werden nicht an mich übertragen;
          Sie können sie in den Browsereinstellungen löschen. Die Komponentenbibliothek unter /storybook speichert
          beim Öffnen technische Einstellungen (z.&nbsp;B. die zuletzt angesehene Story) im localStorage und
          sessionStorage Ihres Browsers. Das ist für die Funktion der Bibliothek erforderlich (§&nbsp;25 Abs. 2 Nr. 2
          TDDDG); die Daten werden nicht an mich übertragen.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-fonts" title="8. Schriftarten">
        <p>
          Die Schriftarten werden von diesem Server geladen. Es besteht keine Verbindung zu Google Fonts oder anderen
          Anbietern.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-rights" title="9. Ihre Rechte">
        <p>
          Sie haben das Recht auf Auskunft (Art.&nbsp;15 DSGVO), Berichtigung (Art.&nbsp;16), Löschung (Art.&nbsp;17), Einschränkung
          der Verarbeitung (Art.&nbsp;18), Datenübertragbarkeit (Art.&nbsp;20) sowie auf Widerspruch gegen Verarbeitungen
          aufgrund berechtigter Interessen (Art.&nbsp;21). Eine E-Mail an die oben genannte Adresse genügt. Außerdem können
          Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Thüringer Landesbeauftragten
          für den Datenschutz und die Informationsfreiheit (TLfDI), Häßlerstraße 8, 99096 Erfurt.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-encryption" title="10. Verschlüsselung">
        <p>
          Die Website nutzt HTTPS; Daten zwischen Ihrem Browser und dem Server werden verschlüsselt übertragen.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-changes" title="11. Änderungen">
        <p>
          Ich passe diese Erklärung an, wenn sich die Website ändert, zum Beispiel wenn ein Spiel mit Rangliste
          hinzukommt.
        </p>
      </LegalPart>
    </LegalPage>
  );
}

/** Переклад із німецької. Закони — з німецькими назвами, поруч GDPR. */
export function DatenschutzEn() {
  return (
    <LegalPage page="datenschutz" lang="en" title="Privacy Policy">
      <p>
        Last updated: December 2026
        <br />
        The <LegalGermanLink page="datenschutz">German version</LegalGermanLink> is the legally binding one.
      </p>
      <LegalPart id="datenschutz-en-controller" title="1. Controller">
        <p>
          Viktoriia Ostrovska, <span lang="de">Ostrower Straße 10, 99734 Nordhausen</span>, Germany.{" "}
          <span className="whitespace-nowrap">Email:</span> <LegalMail />
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-summary" title="2. Overview">
        <p>
          This website is a portfolio. I process personal data only where this is necessary to run the website or when you
          write to me. There are no analytics or tracking tools and no advertising. The website does not use cookies for
          visitors.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-hosting" title="3. Hosting: Vercel">
        <p>
          The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you open a page,
          Vercel processes technically necessary data in server logs: IP address, date and time, page requested, browser and
          operating system, referrer. This is necessary to deliver the website and protect it from attacks. The legal basis
          is Art.&nbsp;6(1)(f) GDPR (DSGVO) (legitimate interest in stable and secure operation). Vercel is certified under
          the EU-U.S. Data Privacy Framework (Art.&nbsp;45 GDPR (DSGVO)); a data processing agreement (Data Processing
          Addendum) is in place with Vercel. The logs are deleted automatically after a short time.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-form" title="4. Contact form: Resend">
        <p>
          When you submit the form, I process your name, your email address and your message in order to answer your
          enquiry. The message is sent to me through the email service Resend (Plus Five Five, Inc., USA). The legal basis is
          Art.&nbsp;6(1)(b) GDPR (DSGVO) if your enquiry is about working together, otherwise Art.&nbsp;6(1)(f) GDPR (DSGVO)
          (legitimate interest in answering enquiries). Resend is certified under the EU-U.S. Data Privacy Framework; EU
          Standard Contractual Clauses also apply. Resend stores emails and logs for up to 30 days. A hidden field protects
          the form from spam bots and contains no personal data. I delete your enquiry as soon as it has been dealt with and
          no statutory retention obligations apply.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-feedback" title="5. Reviews">
        <p>
          When you submit a review, I process your name, your position, your company, your email address, the text of the
          review and how we worked together. Like the contact form, the review form is sent to me through Resend. I publish
          the review, your name, your position, your company and how we worked together on the website only with your consent
          (Art.&nbsp;6(1)(a) GDPR (DSGVO)). I do not publish your email address. I also publish recommendations from LinkedIn
          only with the author’s consent. You can withdraw your consent at any time with effect for the future: write to me,
          and I will remove the review.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-email" title="6. Email and links">
        <p>
          If you write to me by email, I process your details in the same way (Art.&nbsp;6(1)(b) or (f) GDPR (DSGVO)). My
          mailbox is operated by Google (Gmail). LinkedIn, Behance, Telegram, Figma, Notion and DOU are simple links; content
          from these services is not embedded. Their privacy policies apply only once you click a link.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-storage" title="7. Storage in your browser">
        <p>
          The website does not use cookies for visitors. They are needed only to sign in to the admin area, which only I use.
          When you switch the colour scheme (light / dark), your choice is saved in your browser’s localStorage under the key
          “theme” so that the website appears in the chosen scheme on your next visit. It is saved only after you click and
          is strictly necessary for this function (§&nbsp;25(2) no.&nbsp;2 TDDDG). The data is not transmitted to me; you can
          delete it in your browser settings. When opened, the component library at /storybook saves technical settings (e.g.
          the last story viewed) in your browser’s localStorage and sessionStorage. This is necessary for the library to work
          (§&nbsp;25(2) no.&nbsp;2 TDDDG); the data is not transmitted to me.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-fonts" title="8. Fonts">
        <p>
          The fonts are loaded from this server. No connection is made to Google Fonts or other providers.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-rights" title="9. Your rights">
        <p>
          You have the right of access (Art.&nbsp;15 GDPR (DSGVO)), rectification (Art.&nbsp;16), erasure (Art.&nbsp;17),
          restriction of processing (Art.&nbsp;18), data portability (Art.&nbsp;20) and the right to object to processing based
          on legitimate interests (Art.&nbsp;21). An email to the address above is enough. You can also lodge a complaint with
          a data protection supervisory authority, for example the{" "}
          <span lang="de">
          Thüringer Landesbeauftragter für den Datenschutz und die Informationsfreiheit (TLfDI), Häßlerstraße 8, 99096
          Erfurt
          </span>
          .
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-encryption" title="10. Encryption">
        <p>
          The website uses HTTPS; data between your browser and the server is transmitted in encrypted form.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-changes" title="11. Changes">
        <p>
          I will update this policy when the website changes, for example when a game with a leaderboard is added.
        </p>
      </LegalPart>
    </LegalPage>
  );
}
