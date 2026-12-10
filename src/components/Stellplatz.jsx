const stellplatzBild = "/assets/IMG-20261204-WA0011.webp";
const mapsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Rotrehre%209%2C%2031542%20Bad%20Nenndorf%2C%20Deutschland";

export default function Stellplatz() {
  return (
    <section className="stellplatz" id="stellplatz" aria-labelledby="stellplatz-title">
      <div className="stellplatz-container">
        <header className="stellplatz-intro">
          <p className="stellplatz-eyebrow">MIET-DEIN-IMBISS · BAD NENNDORF</p>
          <h2 id="stellplatz-title">
            Wir sind wieder da!
            <span>Jetzt mit festem Standplatz.</span>
          </h2>
          <p className="stellplatz-lead">
            Frisch zubereitet, direkt aus unserem Imbisswagen: Besucht uns
            auf dem Parkplatz des BAUAKTIV Discount Baumarkts in Bad Nenndorf.
            Wir freuen uns auf euch!
          </p>
        </header>

        <figure className="stellplatz-photo">
          <img
            src={stellplatzBild}
            alt="Pommes & Wurst Imbisswagen auf dem Parkplatz des BAUAKTIV Discount Baumarkts in Bad Nenndorf"
            width="2000"
            height="922"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="stellplatz-photo-label">
            Neuer fester Standort
          </figcaption>
        </figure>

        <div className="stellplatz-info">
          <div className="stellplatz-info-card">
            <p className="stellplatz-card-eyebrow">HIER FINDET IHR UNS</p>
            <h3>Direkt am BAUAKTIV Baumarkt</h3>
            <address>
              Rotrehre 9
              <span>31542 Bad Nenndorf</span>
              <span>Auf dem Baumarkt-Parkplatz</span>
            </address>
          </div>

          <div className="stellplatz-info-card">
            <p className="stellplatz-card-eyebrow">UNSERE ÖFFNUNGSZEITEN</p>
            <h3>Donnerstag bis Samstag</h3>
            <dl className="stellplatz-hours">
              <div><dt>Donnerstag</dt><dd>10:30–18:30 Uhr</dd></div>
              <div><dt>Freitag</dt><dd>10:30–18:30 Uhr</dd></div>
              <div><dt>Samstag</dt><dd>10:30–18:30 Uhr</dd></div>
            </dl>
          </div>
        </div>

        <div className="stellplatz-bottom">
          <div>
            <h3>Hunger bekommen?</h3>
            <p>
              Bratwurst, Currywurst, hausgemachte Frikadellen,
              Bratkartoffeln und weitere Spezialitäten warten auf euch.
            </p>
          </div>
          <a
            className="stellplatz-button"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Route zur Rotrehre 9 in Bad Nenndorf auf Google Maps öffnen"
          >
            Route planen <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p className="stellplatz-catering">
          <strong>Auch für Events:</strong> Unser mobiler Imbiss ist weiterhin
          für Feiern, Firmenfeste und Veranstaltungen buchbar.
        </p>
      </div>
    </section>
  );
}
