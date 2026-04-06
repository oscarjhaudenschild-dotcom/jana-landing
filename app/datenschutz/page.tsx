import Link from "next/link";

export const metadata = {
  title: "Datenschutz | Jana",
};

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="max-w-2xl mx-auto px-8 py-20">

        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors duration-200 mb-12">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Zurück
        </Link>

        <h1 className="font-serif text-foreground mb-2" style={{ fontSize: "2.2rem", letterSpacing: "-0.02em" }}>
          Datenschutzerklärung
        </h1>
        <p className="text-muted mb-12" style={{ fontSize: "15px" }}>Gültig ab 1. April 2026 · gemäss nDSG und DSGVO</p>

        <div className="flex flex-col gap-10" style={{ fontSize: "15px", lineHeight: 1.75, color: "var(--foreground)" }}>

          <section>
            <h2 className="font-semibold text-foreground mb-3" style={{ fontSize: "1rem" }}>1. Verantwortliche Stelle</h2>
            <p className="text-muted">
              Oscar Jonathan Haudenschild<br />
              Oberwilerkirchweg 19, [PLZ Ort]<br />
              E-Mail: <a href="mailto:hallo@jana.ch" className="text-foreground hover:text-accent transition-colors duration-200">hallo@jana.ch</a>
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground mb-3" style={{ fontSize: "1rem" }}>2. Welche Daten wir erheben</h2>
            <p className="text-muted mb-3">
              Beim Besuch dieser Website werden keine Tracking-Cookies gesetzt und keine Analysetools eingesetzt.
            </p>
            <p className="text-muted">
              Wenn Sie über das Buchungsformular einen Demo-Termin vereinbaren, werden Ihr Name und Ihre E-Mail-Adresse
              durch den Drittanbieter Calendly (Calendly LLC, Atlanta, USA) verarbeitet. Für die Datenverarbeitung
              durch Calendly gilt deren eigene{" "}
              <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-2 hover:text-accent transition-colors duration-200">
                Datenschutzerklärung
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground mb-3" style={{ fontSize: "1rem" }}>3. Zweck der Datenverarbeitung</h2>
            <p className="text-muted">
              Die über Calendly erhobenen Daten (Name, E-Mail) werden ausschliesslich zur Koordination
              des Demo-Termins verwendet. Es findet keine Weitergabe an Dritte zu Marketingzwecken statt.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground mb-3" style={{ fontSize: "1rem" }}>4. Hosting</h2>
            <p className="text-muted">
              Diese Website wird bei Vercel Inc. (San Francisco, USA) gehostet. Beim Aufruf der Website
              werden technisch notwendige Server-Logs (IP-Adresse, Zeitstempel, Browser-Typ) vorübergehend
              gespeichert. Diese Daten werden nicht mit anderen Daten verknüpft und nach kurzer Zeit
              automatisch gelöscht.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground mb-3" style={{ fontSize: "1rem" }}>5. Ihre Rechte</h2>
            <p className="text-muted mb-3">
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
              Ihrer Daten sowie das Recht auf Datenübertragbarkeit. Für Anfragen wenden Sie sich an:
            </p>
            <a href="mailto:hallo@jana.ch" className="text-foreground hover:text-accent transition-colors duration-200">
              hallo@jana.ch
            </a>
          </section>

          <section>
            <h2 className="font-semibold text-foreground mb-3" style={{ fontSize: "1rem" }}>6. Änderungen dieser Erklärung</h2>
            <p className="text-muted">
              Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen. Die jeweils aktuelle
              Version ist auf dieser Seite abrufbar.
            </p>
          </section>

          <div style={{ borderTop: "0.5px solid rgba(0,0,0,0.1)", paddingTop: "2rem" }}>
            <p className="text-muted" style={{ fontSize: "14px" }}>
              Bei Fragen zum Datenschutz erreichen Sie uns jederzeit unter{" "}
              <a href="mailto:hallo@jana.ch" className="text-foreground hover:text-accent transition-colors duration-200">
                hallo@jana.ch
              </a>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
