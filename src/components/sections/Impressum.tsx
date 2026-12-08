import { LegalContactLink, LegalMail, LegalPart, LegalVersion } from "./Legal";

/** Німецька версія, юридично чинна: стоїть першою. */
export function ImpressumDe() {
  return (
    <LegalVersion id="impressum-de" lang="de" headingLevel={1} title="Impressum">
      <p>Angaben gemäß §&nbsp;5 DDG</p>
      <address className="not-italic">
        Viktoriia Ostrovska
        <br />
        UX/UI-Designerin
        <br />
        Ostrower Straße 10
        <br />
        99734 Nordhausen
        <br />
        Deutschland
      </address>
      <LegalPart id="impressum-de-kontakt" headingLevel={2} title="Kontakt">
        <p>
          <span className="whitespace-nowrap">E-Mail:</span> <LegalMail row />
        </p>
        <p>
          Kontaktformular: <LegalContactLink>ostrovska-design-system.vercel.app/contact</LegalContactLink>
        </p>
      </LegalPart>
      <LegalPart id="impressum-de-bildnachweise" headingLevel={2} title="Bildnachweise">
        <p className="wrap-break-word">
          Sticker-Illustrationen (Fuchs-Maskottchen): Tosha, nomotakitoga.straw.page
          <br />
          Fotos: Viktoriia Ostrovska
        </p>
      </LegalPart>
    </LegalVersion>
  );
}

export function ImpressumUk() {
  return (
    <LegalVersion
      id="impressum-uk"
      headingLevel={2}
      title={
        <>
          <span lang="de">Impressum</span> — відомості про власницю сайту
        </>
      }
    >
      <p>
        Обовʼязкові дані за §&nbsp;5 DDG (закон Німеччини про цифрові сервіси). Юридично чинна — німецька версія вище.
      </p>
      <address className="not-italic">
        Вікторія Островська (Viktoriia Ostrovska)
        <br />
        UX/UI-дизайнерка
        <br />
        <span lang="de">Ostrower Straße 10</span>
        <br />
        <span lang="de">99734 Nordhausen</span>
        <br />
        Німеччина
      </address>
      <LegalPart id="impressum-uk-contacts" headingLevel={3} title="Контакти">
        <p>
          Пошта: <LegalMail row />
        </p>
        <p>
          Форма: <LegalContactLink>сторінка «Контакти»</LegalContactLink>
        </p>
      </LegalPart>
      <LegalPart id="impressum-uk-images" headingLevel={3} title="Авторство зображень">
        <p className="wrap-break-word">
          Стікери з лисичкою: Tosha, nomotakitoga.straw.page
          <br />
          Фото: Вікторія Островська
        </p>
      </LegalPart>
    </LegalVersion>
  );
}
