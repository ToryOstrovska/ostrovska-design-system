import { LegalExternalLink, LegalGermanLink, LegalMail, LegalPage, LegalPart } from "./Legal";

/** Змінюєш текст однією мовою — зміни й іншими: розділи збігаються за номерами й закінченнями id. */
export function DatenschutzUk() {
  return (
    <LegalPage page="datenschutz" lang="uk" title="Політика конфіденційності">
      <p>
        Редакція: січень 2027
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
          Це сайт-портфоліо. Я обробляю персональні дані лише тоді, коли без них сайт не працює, коли ви самі
          пишете мені або записуєте свій результат у рейтинг гри (розділ 8). Я бачу лише загальну статистику відвідувань, без cookies (розділ 3). Рекламних трекерів і реклами на сайті немає. Сам сайт не використовує cookies для
          відвідувачів. Демо-відео завантажуються з Vimeo і Loom лише після вашого натискання (розділ 7).
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-hosting" title="3. Хостинг і статистика: Vercel">
        <p>
          Сайт розміщено у Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, США. Коли ви відкриваєте
          сторінку, Vercel технічно отримує й коротко зберігає в журналах сервера IP-адресу, дату й час, адресу
          сторінки, браузер і систему, сторінку, з якої ви прийшли. Це потрібно, щоб показати сайт і захистити його
          від атак. Підстава: ст.&nbsp;6 (1) (f) DSGVO – законний інтерес у стабільній і безпечній роботі сайту.
          Vercel сертифіковано за EU-U.S. Data Privacy Framework (ст.&nbsp;45 DSGVO), з Vercel діє договір про
          обробку даних (Data Processing Addendum). Журнали видаляються автоматично за короткий час.
        </p>
        <p>
          Щоб розуміти, які сторінки відкривають і звідки приходять відвідувачі, я користуюся Vercel Web Analytics.
          Cookies вона не використовує. Vercel отримує адресу сторінки, час, сайт, з якого ви прийшли, приблизне місце
          (країна, регіон, місто), тип пристрою, операційну систему й браузер. Щоб порахувати відвідувачів, Vercel
          створює із запиту код (хеш); за даними Vercel, його відкидають через 24 години. Мені видно загальні цифри, а
          не окремих людей. Підстава: ст.&nbsp;6 (1) (f) DSGVO – законний інтерес розуміти, як користуються сайтом, і
          покращувати його.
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
      <LegalPart id="datenschutz-uk-video" title="7. Відео: Vimeo і Loom">
        <p>
          У деяких кейсах є демо-відео з Vimeo або Loom. Доки ви не натиснули «Дивитися демо», видно лише картинку з
          цього сервера, і жодні дані до цих сервісів не йдуть. Натиснувши кнопку, ви погоджуєтеся завантажити плеєр.
          Тоді сервіс отримує вашу IP-адресу, дані про браузер і пристрій, адресу мого сайту й інформацію про
          перегляд. Він також може зберегти у вашому браузері cookies чи подібні дані.
        </p>
        <p>
          Vimeo: Vimeo.com, Inc., 330 West 34th Street, 10th Floor, New York, NY 10001, США. Плеєр вбудовано з
          налаштуванням «Do Not Track». За даними Vimeo, тоді він ставить лише нові cookies, потрібні для безпечної
          роботи. Політика:{" "}
          <LegalExternalLink href="https://vimeo.com/legal/privacy">vimeo.com/legal/privacy</LegalExternalLink>.
        </p>
        <p>
          Loom: сервіс Atlassian (Atlassian Pty Ltd і Atlassian, Inc., c/o Atlassian US, Inc., 350 Bush Street, Floor
          13, San Francisco, CA 94104, США). Loom рахує перегляди й може використовувати cookies для аналітики. Якщо
          ви ввійшли в Loom, я можу побачити, що ви дивилися відео. Політика:{" "}
          <LegalExternalLink href="https://www.atlassian.com/legal/privacy-policy">atlassian.com/legal/privacy-policy</LegalExternalLink>.
        </p>
        <p>
          Підстава – ваша згода (ст.&nbsp;6 (1) (a) DSGVO, §&nbsp;25 (1) TDDDG). Дані можуть оброблятися у США. Vimeo
          й Atlassian, разом із Loom, сертифіковано за EU-U.S. Data Privacy Framework (ст.&nbsp;45 DSGVO). Вашу згоду
          сайт не запамʼятовує: після оновлення сторінки плеєр знову вимкнено. Так ви можете відкликати її на
          майбутнє, а збережені cookies видалити в налаштуваннях браузера.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-game" title="8. Рейтинг гри: Upstash">
        <p>
          У грі «Лисичка-бігунка» можна записати свій результат у рейтинг. Це необов’язково: грати можна й без
          цього. Якщо ви натискаєте «У рейтинг», я зберігаю ім’я, яке ви вписали, кількість монет, час забігу й
          дату й час запису. Ім’я, монети й час бачать усі відвідувачі сторінки. Справжнє прізвище не потрібне, досить
          прізвиська. Підстава: ваша згода (ст.&nbsp;6 (1) (a) DSGVO). Згоду можна відкликати будь-коли: напишіть
          мені ім’я, результат і приблизно коли ви його записали, щоб я впевнилася, що запис ваш, і я його видалю.
          Обробка до відкликання лишається законною.
        </p>
        <p>
          Записи зберігаються в базі даних Upstash (Upstash, Inc., Каліфорнія, США) на сервері у Франкфурті. За
          даними Upstash, компанію сертифіковано за EU-U.S. Data Privacy Framework. Договір про обробку даних (Data
          Processing Addendum) є частиною умов сервісу, додатково передбачено стандартні договірні положення ЄС. У
          базі лишаються 500 найкращих результатів, кожен не довше 12 місяців, потім вони видаляються автоматично.
          У резервних копіях Upstash видалений запис може лишатися трохи довше.
        </p>
        <p>
          Щоб захистити рейтинг від спаму, сервер перетворює вашу IP-адресу на код (хеш) і зберігає його не довше
          однієї години. Підстава: ст.&nbsp;6 (1) (f) DSGVO – законний інтерес у захисті від зловживань. У вашому
          браузері гра нічого не зберігає.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-storage" title="9. Що зберігається у вашому браузері">
        <p>
          Сам сайт не використовує cookies для відвідувачів. Їх можуть зберегти Vimeo або Loom, якщо ви запустите
          відео (розділ 7). Cookies сайту потрібні лише для входу в адмінку, якою користуюся тільки я. Коли ви
          перемикаєте тему (світла / темна), ваш вибір зберігається в localStorage браузера під ключем{" "}
          <code className="font-sans text-ink">theme</code>, щоб наступного разу сайт відкрився у вибраній темі. Запис
          відбувається лише після вашого натискання і потрібен саме для цієї функції (§&nbsp;25 (2) Nr. 2 TDDDG). Мені
          ці дані не передаються, видалити їх можна в налаштуваннях браузера. Бібліотека компонентів за адресою
          /storybook, щойно ви її відкриєте, зберігає в localStorage і sessionStorage браузера свої технічні
          налаштування (наприклад, яку історію ви переглядали останньою). Це потрібно для роботи самої бібліотеки
          (§&nbsp;25 (2) Nr. 2 TDDDG), мені ці дані не передаються.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-fonts" title="10. Шрифти">
        <p>
          Шрифти завантажуються з цього ж сервера. До Google Fonts чи інших сервісів сайт не звертається.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-rights" title="11. Ваші права">
        <p>
          Ви можете попросити доступ до своїх даних (ст.&nbsp;15 DSGVO), виправлення (ст.&nbsp;16), видалення (ст.&nbsp;17),
          обмеження обробки (ст.&nbsp;18), перенесення (ст.&nbsp;20) і заперечити проти обробки на підставі законного інтересу
          (ст.&nbsp;21). Достатньо написати на пошту вище. Ви також маєте право поскаржитися до наглядового органу,
          наприклад Уповноваженого з захисту даних Тюрингії: <span lang="de">Thüringer Landesbeauftragter für den
          Datenschutz und die Informationsfreiheit (TLfDI), Häßlerstraße 8, 99096 Erfurt</span>.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-encryption" title="12. Шифрування">
        <p>
          Сайт працює через HTTPS: дані між вашим браузером і сервером передаються зашифрованими.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-uk-changes" title="13. Зміни">
        <p>
          Я оновлю цю сторінку, коли на сайті з’явиться щось нове.
        </p>
      </LegalPart>
    </LegalPage>
  );
}

export function DatenschutzDe() {
  return (
    // &shy; — мʼякий перенос: на телефоні слово Caveat 48 ширше за колонку.
    <LegalPage page="datenschutz" lang="de" title="Datenschutz&shy;erklärung">
      <p>Stand: Januar 2027</p>
      <LegalPart id="datenschutz-de-controller" title="1. Verantwortliche">
        <p>
          Viktoriia Ostrovska, Ostrower Straße 10, 99734 Nordhausen, Deutschland. <span className="whitespace-nowrap">E-Mail:</span> <LegalMail />
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-summary" title="2. Überblick">
        <p>
          Diese Website ist ein Portfolio. Ich verarbeite personenbezogene Daten nur, soweit es für den Betrieb der
          Website nötig ist, Sie mir schreiben oder Ihr Ergebnis in die Rangliste des Spiels eintragen (Abschnitt 8). Ich sehe nur eine allgemeine Besuchsstatistik ohne Cookies (Abschnitt 3). Es gibt keine Werbe-Tracker und keine Werbung. Die
          Website selbst verwendet für Besucherinnen und Besucher keine Cookies. Demovideos werden erst nach Ihrem
          Klick von Vimeo und Loom geladen (Abschnitt 7).
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-hosting" title="3. Hosting und Statistik: Vercel">
        <p>
          Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf
          einer Seite verarbeitet Vercel technisch notwendige Daten in Server-Logs: IP-Adresse, Datum und Uhrzeit,
          aufgerufene Seite, Browser und Betriebssystem, Referrer. Das ist nötig, um die Website auszuliefern und vor
          Angriffen zu schützen. Rechtsgrundlage ist Art.&nbsp;6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem
          stabilen und sicheren Betrieb). Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert
          (Art.&nbsp;45 DSGVO); mit Vercel besteht ein Auftragsverarbeitungsvertrag (Data Processing Addendum). Die
          Logs werden nach kurzer Zeit automatisch gelöscht.
        </p>
        <p>
          Um zu verstehen, welche Seiten aufgerufen werden und woher Besucherinnen und Besucher kommen, nutze ich
          Vercel Web Analytics. Der Dienst verwendet keine Cookies. Vercel erhält die Adresse der Seite, die Uhrzeit,
          die Website, von der Sie kommen, den ungefähren Standort (Land, Region, Stadt), Gerätetyp, Betriebssystem
          und Browser. Um Besuche zu zählen, erzeugt Vercel aus der Anfrage einen Code (Hash), der nach Angaben von
          Vercel nach 24 Stunden verworfen wird. Ich sehe nur zusammengefasste Zahlen, keine einzelnen Personen.
          Rechtsgrundlage ist Art.&nbsp;6 Abs. 1 lit. f DSGVO (berechtigtes Interesse daran, die Nutzung der Website
          zu verstehen und sie zu verbessern).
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
      <LegalPart id="datenschutz-de-video" title="7. Videos: Vimeo und Loom">
        <p>
          Einige Fallstudien enthalten Demovideos von Vimeo oder Loom. Bis Sie auf
          „<span lang="uk">Дивитися демо</span>“ (Demo ansehen) klicken, sehen Sie nur ein Vorschaubild von diesem
          Server; es werden keine Daten an diese Dienste übertragen. Mit dem Klick willigen Sie ein, dass der Player
          geladen wird. Der Dienst erhält dann Ihre IP-Adresse, Angaben zu Browser und Gerät, die Adresse meiner
          Website und Informationen zur Wiedergabe. Er kann außerdem Cookies oder ähnliche Daten in Ihrem Browser
          speichern.
        </p>
        <p>
          Vimeo: Vimeo.com, Inc., 330 West 34th Street, 10th Floor, New York, NY 10001, USA. Der Player ist mit der
          Einstellung „Do Not Track“ eingebunden. Nach Angaben von Vimeo werden dann nur neue Cookies gesetzt, die für
          den sicheren Betrieb nötig sind. Datenschutzerklärung:{" "}
          <LegalExternalLink href="https://vimeo.com/legal/privacy">vimeo.com/legal/privacy</LegalExternalLink>.
        </p>
        <p>
          Loom: ein Dienst von Atlassian (Atlassian Pty Ltd und Atlassian, Inc., c/o Atlassian US, Inc., 350 Bush
          Street, Floor 13, San Francisco, CA 94104, USA). Loom zählt Aufrufe und kann Cookies zu Analysezwecken
          verwenden. Wenn Sie bei Loom angemeldet sind, kann ich sehen, dass Sie das Video angesehen haben.
          Datenschutzerklärung:{" "}
          <LegalExternalLink href="https://www.atlassian.com/legal/privacy-policy">atlassian.com/legal/privacy-policy</LegalExternalLink>.
        </p>
        <p>
          Rechtsgrundlage ist Ihre Einwilligung (Art.&nbsp;6 Abs. 1 lit. a DSGVO, §&nbsp;25 Abs. 1 TDDDG). Die Daten
          können in den USA verarbeitet werden. Vimeo und Atlassian einschließlich Loom sind nach dem EU-U.S. Data
          Privacy Framework zertifiziert (Art.&nbsp;45 DSGVO). Die Website speichert Ihre Einwilligung nicht: Nach dem
          Neuladen der Seite ist der Player wieder deaktiviert. So können Sie die Einwilligung mit Wirkung für die
          Zukunft widerrufen; gespeicherte Cookies können Sie in den Browsereinstellungen löschen.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-game" title="8. Rangliste des Spiels: Upstash">
        <p>
          Im Spiel „Fuchslauf“ können Sie Ihr Ergebnis in eine Rangliste eintragen. Das ist freiwillig; Sie können
          auch ohne Eintrag spielen. Wenn Sie Ihr Ergebnis eintragen, speichere ich den von Ihnen gewählten Namen,
          die Anzahl der Münzen, die Laufzeit sowie Datum und Uhrzeit des Eintrags. Name, Münzen und Laufzeit sind für alle
          Besucherinnen und Besucher der Seite sichtbar. Ein echter Nachname ist nicht nötig, ein Spitzname genügt.
          Rechtsgrundlage ist Ihre Einwilligung (Art.&nbsp;6 Abs. 1 lit. a DSGVO). Sie können sie jederzeit mit
          Wirkung für die Zukunft widerrufen: Schreiben Sie mir den Namen, das Ergebnis und
          ungefähr, wann Sie es eingetragen haben, damit ich sicher sein kann, dass es Ihr Eintrag ist. Dann lösche
          ich ihn.
        </p>
        <p>
          Die Einträge werden in einer Datenbank von Upstash (Upstash, Inc., Kalifornien, USA) auf einem Server in
          Frankfurt am Main gespeichert. Upstash ist nach eigenen Angaben nach dem EU-U.S. Data Privacy Framework
          zertifiziert. Der Vertrag zur Auftragsverarbeitung (Data Processing Addendum) ist Bestandteil der
          Nutzungsbedingungen; ergänzend sind EU-Standardvertragsklauseln vorgesehen. Gespeichert bleiben die 500
          besten Ergebnisse, jeweils höchstens 12 Monate; danach werden sie automatisch gelöscht. In
          Sicherungskopien von Upstash kann ein gelöschter Eintrag noch kurze Zeit enthalten sein.
        </p>
        <p>
          Zum Schutz der Rangliste vor Spam wandelt der Server Ihre IP-Adresse in einen Hashwert um und speichert
          diesen höchstens eine Stunde. Rechtsgrundlage ist Art.&nbsp;6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
          am Schutz vor Missbrauch). In Ihrem Browser speichert das Spiel nichts.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-storage" title="9. Speicherung im Browser">
        <p>
          Die Website selbst verwendet für Besucherinnen und Besucher keine Cookies. Vimeo oder Loom können Cookies
          speichern, wenn Sie ein Video starten (Abschnitt 7). Cookies der Website sind nur für die Anmeldung im
          Verwaltungsbereich nötig, den ausschließlich ich nutze. Wenn Sie das Farbschema (hell / dunkel) wechseln,
          wird Ihre Wahl im localStorage Ihres Browsers unter dem Schlüssel „theme&quot; gespeichert, damit die
          Website beim nächsten Besuch im gewählten Schema erscheint. Die Speicherung erfolgt nur nach Ihrem Klick und
          ist für diese Funktion unbedingt erforderlich (§&nbsp;25 Abs. 2 Nr. 2 TDDDG). Die Daten werden nicht an mich
          übertragen; Sie können sie in den Browsereinstellungen löschen. Die Komponentenbibliothek unter /storybook
          speichert beim Öffnen technische Einstellungen (z.&nbsp;B. die zuletzt angesehene Story) im localStorage und
          sessionStorage Ihres Browsers. Das ist für die Funktion der Bibliothek erforderlich (§&nbsp;25 Abs. 2 Nr. 2
          TDDDG); die Daten werden nicht an mich übertragen.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-fonts" title="10. Schriftarten">
        <p>
          Die Schriftarten werden von diesem Server geladen. Es besteht keine Verbindung zu Google Fonts oder anderen
          Anbietern.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-rights" title="11. Ihre Rechte">
        <p>
          Sie haben das Recht auf Auskunft (Art.&nbsp;15 DSGVO), Berichtigung (Art.&nbsp;16), Löschung (Art.&nbsp;17), Einschränkung
          der Verarbeitung (Art.&nbsp;18), Datenübertragbarkeit (Art.&nbsp;20) sowie auf Widerspruch gegen Verarbeitungen
          aufgrund berechtigter Interessen (Art.&nbsp;21). Eine E-Mail an die oben genannte Adresse genügt. Außerdem können
          Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Thüringer Landesbeauftragten
          für den Datenschutz und die Informationsfreiheit (TLfDI), Häßlerstraße 8, 99096 Erfurt.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-encryption" title="12. Verschlüsselung">
        <p>
          Die Website nutzt HTTPS; Daten zwischen Ihrem Browser und dem Server werden verschlüsselt übertragen.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-de-changes" title="13. Änderungen">
        <p>
          Ich passe diese Erklärung an, wenn sich die Website ändert.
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
        Last updated: January 2027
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
          This website is a portfolio. I process personal data only where this is necessary to run the website, when
          you write to me or when you add your result to the game’s leaderboard (section 8). I only see general visit statistics, without cookies (section 3). There are no advertising trackers and no advertising. The website itself does not
          use cookies for visitors. Demo videos are loaded from Vimeo and Loom only after you click (section 7).
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-hosting" title="3. Hosting and statistics: Vercel">
        <p>
          The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you open a page,
          Vercel processes technically necessary data in server logs: IP address, date and time, page requested, browser and
          operating system, referrer. This is necessary to deliver the website and protect it from attacks. The legal basis
          is Art.&nbsp;6(1)(f) GDPR (DSGVO) (legitimate interest in stable and secure operation). Vercel is certified under
          the EU-U.S. Data Privacy Framework (Art.&nbsp;45 GDPR (DSGVO)); a data processing agreement (Data Processing
          Addendum) is in place with Vercel. The logs are deleted automatically after a short time.
        </p>
        <p>
          To understand which pages are opened and where visitors come from, I use Vercel Web Analytics. It does not
          use cookies. Vercel receives the page address, the time, the website you came from, your approximate
          location (country, region, city), device type, operating system and browser. To count visitors, Vercel
          creates a code (hash) from the request, which, according to Vercel, is discarded after 24 hours. I see only
          aggregated figures, not individual people. The legal basis is Art.&nbsp;6(1)(f) GDPR (DSGVO) (legitimate
          interest in understanding how the website is used and improving it).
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
      <LegalPart id="datenschutz-en-video" title="7. Videos: Vimeo and Loom">
        <p>
          Some case studies contain demo videos from Vimeo or Loom. Until you click
          “<span lang="uk">Дивитися демо</span>” (Watch demo), you see only a preview image from this server, and no
          data is sent to these services. By clicking, you consent to the player being loaded. The service then
          receives your IP address, details of your browser and device, the address of my website and information
          about playback. It may also store cookies or similar data in your browser.
        </p>
        <p>
          Vimeo: Vimeo.com, Inc., 330 West 34th Street, 10th Floor, New York, NY 10001, USA. The player is embedded
          with the “Do Not Track” setting. According to Vimeo, it then sets only those new cookies that are needed for
          secure operation. Privacy policy:{" "}
          <LegalExternalLink href="https://vimeo.com/legal/privacy">vimeo.com/legal/privacy</LegalExternalLink>.
        </p>
        <p>
          Loom: a service of Atlassian (Atlassian Pty Ltd and Atlassian, Inc., c/o Atlassian US, Inc., 350 Bush
          Street, Floor 13, San Francisco, CA 94104, USA). Loom counts views and may use cookies for analytics. If you
          are signed in to Loom, I can see that you watched the video. Privacy policy:{" "}
          <LegalExternalLink href="https://www.atlassian.com/legal/privacy-policy">atlassian.com/legal/privacy-policy</LegalExternalLink>.
        </p>
        <p>
          The legal basis is your consent (Art.&nbsp;6(1)(a) GDPR (DSGVO), §&nbsp;25(1) TDDDG). The data may be
          processed in the USA. Vimeo and Atlassian, including Loom, are certified under the EU-U.S. Data Privacy
          Framework (Art.&nbsp;45 GDPR (DSGVO)). The website does not store your consent: after you reload the page,
          the player is off again. This lets you withdraw your consent with effect for the future; you can delete
          stored cookies in your browser settings.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-game" title="8. Game leaderboard: Upstash">
        <p>
          In the game “Fox Run” you can add your result to a leaderboard. This is optional; you can also play
          without it. When you add your result, I store the name you entered, the number of coins, the running time
          and the date and time of the entry. The name, coins and time are visible to everyone who visits the page. There is
          no need for your real surname; a nickname is enough. The legal basis is your consent (Art.&nbsp;6(1)(a)
          GDPR (DSGVO)). You can withdraw it at any time with effect for the future: send me the name, the
          result and roughly when you added it, so I can be sure the entry is yours, and I will delete it.
        </p>
        <p>
          The entries are stored in a database provided by Upstash (Upstash, Inc., California, USA) on a server in
          Frankfurt, Germany. Upstash states that it is certified under the EU-U.S. Data Privacy Framework. The
          Data Processing Addendum is part of its terms of service; EU Standard Contractual Clauses are provided
          for in addition. The 500 best results are kept, each for no longer than 12 months, and are then deleted
          automatically. A deleted entry may remain in Upstash backups for a short time.
        </p>
        <p>
          To protect the leaderboard from spam, the server turns your IP address into a hash and stores it for no
          longer than one hour. The legal basis is Art.&nbsp;6(1)(f) GDPR (DSGVO) (legitimate interest in
          preventing abuse). The game stores nothing in your browser.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-storage" title="9. Storage in your browser">
        <p>
          The website itself does not use cookies for visitors. Vimeo or Loom may store cookies if you start a video
          (section 7). The website’s own cookies are needed only to sign in to the admin area, which only I use. When
          you switch the colour scheme (light / dark), your choice is saved in your browser’s localStorage under the
          key “theme” so that the website appears in the chosen scheme on your next visit. It is saved only after you
          click and is strictly necessary for this function (§&nbsp;25(2) no.&nbsp;2 TDDDG). The data is not
          transmitted to me; you can delete it in your browser settings. When opened, the component library at
          /storybook saves technical settings (e.g. the last story viewed) in your browser’s localStorage and
          sessionStorage. This is necessary for the library to work (§&nbsp;25(2) no.&nbsp;2 TDDDG); the data is not
          transmitted to me.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-fonts" title="10. Fonts">
        <p>
          The fonts are loaded from this server. No connection is made to Google Fonts or other providers.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-rights" title="11. Your rights">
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
      <LegalPart id="datenschutz-en-encryption" title="12. Encryption">
        <p>
          The website uses HTTPS; data between your browser and the server is transmitted in encrypted form.
        </p>
      </LegalPart>
      <LegalPart id="datenschutz-en-changes" title="13. Changes">
        <p>
          I will update this policy when the website changes.
        </p>
      </LegalPart>
    </LegalPage>
  );
}
