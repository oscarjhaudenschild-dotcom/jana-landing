import Link from "next/link";

export const metadata = {
  title: "Impressum | Jana",
};

export default function Impressum() {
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
          Impressum
        </h1>
        <p className="text-muted mb-12" style={{ fontSize: "15px" }}>Angaben gemäss Art. 944 OR</p>

        <div className="flex flex-col gap-10" style={{ fontSize: "15px", lineHeight: 1.75 }}>

          <section>
            <p className="font-semibold text-foreground uppercase mb-3" style={{ fontSize: "11px", letterSpacing: "0.12em" }}>Betreiber</p>
            <p className="text-foreground">Oscar Jonathan Haudenschild</p>
          </section>

          <section>
            <p className="font-semibold text-foreground uppercase mb-3" style={{ fontSize: "11px", letterSpacing: "0.12em" }}>Adresse</p>
            <p className="text-foreground">
              Oberwilerkirchweg 19<br />
              [PLZ Ort]
            </p>
          </section>

          <section>
            <p className="font-semibold text-foreground uppercase mb-3" style={{ fontSize: "11px", letterSpacing: "0.12em" }}>Kontakt</p>
            <a href="mailto:hallo@jana.ch" className="text-foreground hover:text-accent transition-colors duration-200">
              hallo@jana.ch
            </a>
          </section>

          <section>
            <p className="font-semibold text-foreground uppercase mb-3" style={{ fontSize: "11px", letterSpacing: "0.12em" }}>UID</p>
            <p className="text-muted">Wird ergänzt nach Eintragung</p>
          </section>

          <section>
            <p className="font-semibold text-foreground uppercase mb-3" style={{ fontSize: "11px", letterSpacing: "0.12em" }}>Verantwortlich für den Inhalt</p>
            <p className="text-foreground">Oscar Jonathan Haudenschild</p>
          </section>

          <div style={{ borderTop: "0.5px solid rgba(0,0,0,0.1)", paddingTop: "2rem" }}>
            <p className="text-muted" style={{ fontSize: "14px" }}>
              Trotz sorgfältiger Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.
              Für den Inhalt der verlinkten Seiten sind ausschliesslich deren Betreiber verantwortlich.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
