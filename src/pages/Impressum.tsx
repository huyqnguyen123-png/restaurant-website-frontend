import LegalPage, { Fill, LegalSection } from '../components/LegalPage'
import { LEGAL_INFO } from '../utils/legalInfo'
import { RESTAURANT_ADDRESS, RESTAURANT_EMAIL, RESTAURANT_PHONE } from '../utils/restaurantInfo'

export default function Impressum() {
  const address = RESTAURANT_ADDRESS.split(',').map((part) => part.trim())

  return (
    <LegalPage title="Impressum">
      <LegalSection title="Angaben gemäß § 5 DDG">
        <p>
          {LEGAL_INFO.businessName}
          <br />
          Inhaber/in: <Fill value={LEGAL_INFO.ownerName} label="Vor- und Nachname des Inhabers" />
          {LEGAL_INFO.legalForm && (
            <>
              <br />
              Rechtsform: {LEGAL_INFO.legalForm}
            </>
          )}
          {address.map((line) => (
            <span key={line}>
              <br />
              {line}
            </span>
          ))}
        </p>
      </LegalSection>

      <LegalSection title="Kontakt">
        <p>
          Telefon:{' '}
          <a href={`tel:${RESTAURANT_PHONE.replace(/\s/g, '')}`} className="hover:text-primary">
            {RESTAURANT_PHONE}
          </a>
          <br />
          E-Mail:{' '}
          <a href={`mailto:${RESTAURANT_EMAIL}`} className="hover:text-primary break-all">
            {RESTAURANT_EMAIL}
          </a>
        </p>
      </LegalSection>

      {LEGAL_INFO.registerEntry && (
        <LegalSection title="Registereintrag">
          <p>{LEGAL_INFO.registerEntry}</p>
        </LegalSection>
      )}

      {LEGAL_INFO.vatId && (
        <LegalSection title="Umsatzsteuer-ID">
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
            <br />
            {LEGAL_INFO.vatId}
          </p>
        </LegalSection>
      )}

      <LegalSection title="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
        <p>
          <Fill value={LEGAL_INFO.ownerName} label="Vor- und Nachname des Inhabers" />
          <br />
          {RESTAURANT_ADDRESS}
        </p>
      </LegalSection>

      <LegalSection title="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </LegalSection>

      <LegalSection title="Haftung für Links">
        <p>
          Unsere Website enthält Links zu externen Websites Dritter (z. B. Instagram), auf deren
          Inhalte wir keinen Einfluss haben. Für diese Inhalte ist stets der jeweilige Anbieter oder
          Betreiber der Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden wir
          derartige Links umgehend entfernen.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
