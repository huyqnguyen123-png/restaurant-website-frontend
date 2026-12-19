import { Link } from 'react-router-dom'
import LegalPage, { Fill, LegalSection } from '../components/LegalPage'
import { LEGAL_INFO } from '../utils/legalInfo'
import { RESTAURANT_ADDRESS, RESTAURANT_EMAIL, RESTAURANT_PHONE } from '../utils/restaurantInfo'

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 flex flex-col gap-1">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <LegalSection title="1. Verantwortlicher">
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          <br />
          {LEGAL_INFO.businessName}, Inhaber/in:{' '}
          <Fill value={LEGAL_INFO.ownerName} label="Vor- und Nachname des Inhabers" />
          <br />
          {RESTAURANT_ADDRESS}
          <br />
          Telefon: {RESTAURANT_PHONE}
          <br />
          E-Mail: {RESTAURANT_EMAIL}
        </p>
        <p>
          Weitere Angaben finden Sie in unserem{' '}
          <Link to="/impressum" className="text-primary hover:underline">
            Impressum
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Überblick">
        <p>
          Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung dieser Website
          und zur Bearbeitung Ihrer Bestellungen und Reservierungen erforderlich ist. Diese Website
          setzt <strong className="text-white">keine Cookies</strong> und verwendet{' '}
          <strong className="text-white">keine Analyse-, Tracking- oder Werbedienste</strong>.
        </p>
      </LegalSection>

      <LegalSection title="3. Hosting und Server-Logfiles">
        <p>
          Diese Website wird bei Vercel Inc. (USA) gehostet. Der Server, der Bestellungen und
          Reservierungen entgegennimmt und speichert, sowie die zugehörige Datenbank werden bei
          Railway Corporation (USA) betrieben. Beim Aufruf der Website werden automatisch
          technische Daten verarbeitet, die Ihr Browser übermittelt:
        </p>
        <List
          items={[
            'IP-Adresse',
            'Datum und Uhrzeit des Zugriffs',
            'aufgerufene Seite bzw. Datei',
            'Browsertyp, Betriebssystem und Referrer-URL',
          ]}
        />
        <p>
          Diese Daten sind technisch erforderlich, um die Website sicher und stabil auszuliefern.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren
          und funktionsfähigen Betrieb). Die Anbieter verarbeiten die Daten in unserem Auftrag.
          Soweit dabei Daten in die USA übermittelt werden, erfolgt dies auf Grundlage des
          EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln.
        </p>
      </LegalSection>

      <LegalSection title="4. Online-Bestellung zur Abholung und Tischreservierung">
        <p>Wenn Sie über unsere Website bestellen oder einen Tisch reservieren, verarbeiten wir:</p>
        <List
          items={[
            'Ihren Namen und Ihre Telefonnummer',
            'bei Bestellungen: die bestellten Speisen, Abholdatum und -uhrzeit',
            'bei Reservierungen: Datum, Uhrzeit und Personenzahl',
            'Ihre Anmerkungen, sofern Sie welche angeben',
          ]}
        />
        <p>
          Die Daten werden in unserer Datenbank gespeichert, damit unsere Mitarbeiter Ihre
          Bestellung zubereiten bzw. Ihre Reservierung einplanen können. Über neue Bestellungen und Reservierungen werden die Geräte unserer
          Mitarbeiter per Push-Benachrichtigung informiert. Dafür nutzen wir Firebase Cloud
          Messaging von Google (Google Ireland Limited, Irland / Google LLC, USA); die Benachrichtigung
          enthält Ihren Namen sowie die Abhol- bzw. Reservierungszeit.
        </p>
        <p>
          Wir nutzen Ihre Telefonnummer ausschließlich für Rückfragen zu Ihrer Bestellung oder
          Reservierung — telefonisch, per SMS oder per WhatsApp (WhatsApp Ireland Limited). Eine
          Weitergabe zu Werbezwecken findet nicht statt.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung eines Vertrags bzw.
          vorvertragliche Maßnahmen). Ohne diese Angaben können wir Ihre Bestellung oder Reservierung
          nicht bearbeiten. Wir löschen die Daten, sobald sie für diese Zwecke nicht mehr
          erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten (z. B. handels- und
          steuerrechtliche Fristen für Buchungsbelege von bis zu 10 Jahren) entgegenstehen.
        </p>
      </LegalSection>

      <LegalSection title="5. Kontaktaufnahme per E-Mail oder Telefon">
        <p>
          Das Kontaktformular auf unserer Website sendet keine Daten an unseren Server, sondern
          öffnet Ihr eigenes E-Mail-Programm mit einer vorausgefüllten Nachricht. Wenn Sie uns
          eine E-Mail senden oder anrufen, verarbeiten wir Ihre Angaben (Name, E-Mail-Adresse bzw.
          Telefonnummer, Inhalt der Anfrage), um Ihre Anfrage zu beantworten. Unser E-Mail-Postfach
          wird von Google (Gmail) bereitgestellt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO,
          sofern Ihre Anfrage mit einem Vertrag zusammenhängt, ansonsten Art. 6 Abs. 1 lit. f DSGVO.
        </p>
      </LegalSection>

      <LegalSection title="6. Schriftarten">
        <p>
          Die auf dieser Website verwendeten Schriftarten sind lokal auf unserem Webserver
          eingebunden. Beim Aufruf der Website wird keine Verbindung zu Servern von Google oder
          anderen Schriftarten-Anbietern hergestellt.
        </p>
      </LegalSection>

      <LegalSection title="7. Links zu sozialen Netzwerken und Kartendiensten">
        <p>
          Auf unserer Website verlinken wir auf unser Instagram-Profil. Es handelt sich um einen
          einfachen Link; Daten werden erst an Instagram (Meta Platforms Ireland Limited)
          übermittelt, wenn Sie den Link anklicken und die Seite von Instagram aufrufen. Dort gilt
          die Datenschutzerklärung von Instagram.
        </p>
        <p>
          Für die Routenplanung verlinken wir auf Google Maps (Google Ireland Limited). Auch hier
          werden Daten erst an Google übermittelt, wenn Sie den Link anklicken; dort gilt die
          Datenschutzerklärung von Google.
        </p>
      </LegalSection>

      <LegalSection title="8. SSL- bzw. TLS-Verschlüsselung">
        <p>
          Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine
          verschlüsselte Verbindung erkennen Sie an „https://“ und dem Schloss-Symbol in der
          Adresszeile Ihres Browsers.
        </p>
      </LegalSection>

      <LegalSection title="9. Ihre Rechte">
        <p>Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
        <List
          items={[
            'Auskunft (Art. 15 DSGVO)',
            'Berichtigung (Art. 16 DSGVO)',
            'Löschung (Art. 17 DSGVO)',
            'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
            'Datenübertragbarkeit (Art. 20 DSGVO)',
            'Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)',
          ]}
        />
        <p>
          Soweit eine Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht, können Sie ihr aus Gründen,
          die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wenden Sie sich
          dazu einfach an die oben genannten Kontaktdaten.
        </p>
        <p>
          Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren
          (Art. 77 DSGVO). Für uns zuständig ist der Hessische Beauftragte für Datenschutz und
          Informationsfreiheit (www.datenschutz.hessen.de).
        </p>
      </LegalSection>

      <p className="text-xs text-gray-500">Stand: {LEGAL_INFO.privacyLastUpdated}</p>
    </LegalPage>
  )
}
