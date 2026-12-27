import { LegalContactLink, LegalGermanLink, LegalMail, LegalPage, LegalPart } from "./Legal";

/** Німецька версія, юридично чинна. */
export function ImpressumDe() {
  return (
    <LegalPage page="impressum" lang="de" title="Impressum">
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
      <LegalPart id="impressum-de-kontakt" title="Kontakt">
        <p>
          <span className="whitespace-nowrap">E-Mail:</span> <LegalMail row />
        </p>
        <p>
          Kontaktformular: <LegalContactLink>ostrovska-design-system.vercel.app/contact</LegalContactLink>
        </p>
      </LegalPart>
      <LegalPart id="impressum-de-bildnachweise" title="Bildnachweise">
        <p className="wrap-break-word">
          Sticker-Illustrationen (Fuchs-Maskottchen): Tosha, nomotakitoga.straw.page
          <br />
          Fotos: Viktoriia Ostrovska
        </p>
      </LegalPart>
    </LegalPage>
  );
}

export function ImpressumUk() {
  return (
    <LegalPage
      page="impressum"
      lang="uk"
      title={
        <>
          Правова інформація (<span lang="de">Impressum</span>)
        </>
      }
    >
      <p>
        Обов’язкові дані за §&nbsp;5 DDG (закон Німеччини про цифрові сервіси). Юридично чинна –{" "}
        <LegalGermanLink page="impressum">німецька версія</LegalGermanLink>.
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
      <LegalPart id="impressum-uk-contacts" title="Контакти">
        <p>
          Пошта: <LegalMail row />
        </p>
        <p>
          Форма: <LegalContactLink>сторінка «Контакти»</LegalContactLink>
        </p>
      </LegalPart>
      <LegalPart id="impressum-uk-images" title="Авторство зображень">
        <p className="wrap-break-word">
          Стікери з лисичкою: Tosha, nomotakitoga.straw.page
          <br />
          Фото: Вікторія Островська
        </p>
      </LegalPart>
    </LegalPage>
  );
}
