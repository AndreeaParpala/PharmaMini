import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div>
          <img
            src="/images/pharmacy-home.png"
            alt="farmacie"
            className="home-image"
          />

          <Link to="/asistent-ai">
            <button className="ai-home-btn">✨ Întreabă AI</button>
          </Link>
        </div>
      </section>

    <section className="tips-section">
  <h2>💡 Știați că?</h2>

  <div className="tips-grid">
    <div className="tip-card">
      <h3>Tenul gras vara</h3>
      <p>
        Excesul de sebum poate fi controlat prin curățare zilnică și folosirea
        produselor non-comedogenice. Evită spălarea excesivă a feței.
      </p>
    </div>

    <div className="tip-card">
      <h3>Protecție solară</h3>
      <p>
        Vara este recomandat să folosești un SPF de minimum 30, aplicat la
        fiecare 2 ore pentru protecție eficientă împotriva razelor UV.
      </p>
    </div>

    <div className="tip-card">
  <h3>Primul ajutor în caz de arsură solară</h3>
  <p>
    Răcește zona afectată cu apă rece, evită expunerea la soare și aplică
    creme calmante cu aloe vera sau pantenol. Hidratarea este esențială.
  </p>
</div>

<div className="tip-card">
  <h3>Rolul vitaminei C</h3>
  <p>
    Vitamina C ajută la regenerarea pielii, stimulează producția de colagen
    și protejează împotriva efectelor nocive ale radicalilor liberi.
  </p>
</div>
  </div>
</section>

      <section className="help-contact-section">
        <div className="support-card-new">
          <div className="support-icon">💬</div>
          <h2>Ai nevoie de ajutor?</h2>
          <p>
            Discută rapid cu farmacia pentru întrebări despre produse, stoc sau
            rezervări.
          </p>

          <Link to="/chat-farmacie">
            <button className="support-btn">Deschide chat</button>
          </Link>
        </div>

        <div className="contact-card-new">
          <h2>Contact farmacie</h2>

          <div className="contact-list">
            <div>📍 Timișoara, România</div>
            <div>📞 +40 123 456 789</div>
            <div>✉️ contact@farmacie.ro</div>
            <div>🕘 Luni - Vineri: 08:00 - 20:00</div>
          </div>
        </div>
      </section>
    </div>
  );
}