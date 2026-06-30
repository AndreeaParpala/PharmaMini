import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import "./LoyaltyCard.css";

export default function LoyaltyCard() {
  const [activeCard, setActiveCard] = useState("basic");
  const [open, setOpen] = useState(false);

const userPoints = Number(localStorage.getItem("puncte")) || 0;

  const cards = {
    basic: {
      title: "CARD BASIC",
      minPoints: 0,
      color: "white",
      textColor: "#111",
      description: "Cardul Basic este oferit gratuit tuturor clienților.",
      benefits: [
        "Acumulezi puncte la fiecare achiziție: 1 leu = 1 punct",
        "Ai acces la ofertele standard din aplicație",
        "Poți verifica istoricul rețetelor salvate",
        "Primești recomandări utile prin asistentul AI",
      ],
    },
    bronze: {
      title: "CARD BRONZE",
      minPoints: 800,
      color: "#8b5a2b",
      textColor: "white",
      description:
        "Cardul Bronze este disponibil pentru clienții care au acumulat minimum 800 de puncte.",
      benefits: [
        "5% reducere",
        "Cadou aniversar",
        "Primești recomandări utile prin asistentul AI",
        "Prioritate la promoțiile sezoniere",
      ],
    },
    gold: {
      title: "CARD GOLD",
      minPoints: 3000,
      color: "#c9a227",
      textColor: "#111",
      description:
        "Cardul Gold este nivelul premium pentru privilegii extra. Este disponibil pentru clienții care au acumulat minimum 4000 de puncte.",
      benefits: [
        "Cadou aniversar 50 de lei",
        "Cadou de bun venit",
        "Acces anticipat la promoții",
        "Evenimente VIP",
      ],
    },
  };

  const selected = cards[activeCard];

  const getUserLevel = () => {
    if (userPoints >= 3000) return "gold";
    if (userPoints >= 800) return "bronze";
    return "basic";
  };

  const userLevel = getUserLevel();

  return (
    <div className="loyalty-page">
      <div className="loyalty-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          
        </button>
        <h2>CARD DE FIDELITATE</h2>
      </div> 

      <div className="card-tabs">
        {Object.keys(cards).map((cardKey) => (
          <button
            key={cardKey}
            className={`card-tab ${activeCard === cardKey ? "active" : ""}`}
            onClick={() => {
              setActiveCard(cardKey);
              setOpen(false);
            }}
          >
            <div
              className="mini-card"
              style={{
                backgroundColor: cards[cardKey].color,
                color: cards[cardKey].textColor,
              }}
            >
              {cards[cardKey].title.replace("CARD ", "")}
            </div>
          </button>
        ))}
      </div>

      <div className="loyalty-content">
        <h1>{selected.title}</h1>
        <p className="description">{selected.description}</p>

        <div className="points-box">
          <strong>Punctele tale:</strong> {userPoints}
          <br />
          <span>
            Nivelul tău actual: <b>{cards[userLevel].title}</b>
          </span>
        </div>

        <div className="qr-box">
          <QRCodeSVG
            value={`Card fidelitate - ${cards[userLevel].title} - ${userPoints} puncte`}
            size={130}
          />
        </div>

        <div
          className="accordion"
          style={{
            backgroundColor: selected.color,
            color: selected.textColor,
          }}
          onClick={() => setOpen(!open)}
        >
          <span>SURPRIZE PENTRU CLIENȚI FIDELI</span>
          <span>{open ? "⌃" : "⌄"}</span>
        </div>

        {open && (
          <div className="accordion-content">
            {selected.benefits.map((benefit, index) => (
              <p key={index}>• {benefit}</p>
            ))}
          </div>
        )}

        <p className="terms">
          Pentru mai multe detalii, consultă termenii și condițiile programului
          de fidelitate.
        </p>
      </div>
    </div>
  );
}