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
          Kontaktformular: <LegalContactLink>ostrovska-design-system.vercel.app/de/contact</LegalContactLink>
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

export function ImpressumEn() {
  return (
    <LegalPage
      page="impressum"
      lang="en"
      title={
        <>
          Legal Notice (<span lang="de">Impressum</span>)
        </>
      }
    >
      <p>
        Information in accordance with §&nbsp;5 DDG. The{" "}
        <LegalGermanLink page="impressum">German version</LegalGermanLink> is the legally binding one.
      </p>
      <address className="not-italic">
        Viktoriia Ostrovska
        <br />
        UX/UI designer
        <br />
        <span lang="de">Ostrower Straße 10</span>
        <br />
        <span lang="de">99734 Nordhausen</span>
        <br />
        Germany
      </address>
      <LegalPart id="impressum-en-contact" title="Contact">
        <p>
          <span className="whitespace-nowrap">Email:</span> <LegalMail row />
        </p>
        <p>
          Contact form: <LegalContactLink>ostrovska-design-system.vercel.app/en/contact</LegalContactLink>
        </p>
      </LegalPart>
      <LegalPart id="impressum-en-images" title="Image credits">
        <p className="wrap-break-word">
          Sticker illustrations (fox mascot): Tosha, nomotakitoga.straw.page
          <br />
          Photos: Viktoriia Ostrovska
        </p>
      </LegalPart>
    </LegalPage>
  );
}
