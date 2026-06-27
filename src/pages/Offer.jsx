export default function Offer() {
  const oferte = [
    {
      nume: "Parasinus",
      categorie: "Răceală",
      pretVechi: "28.99 lei",
      pretNou: "25 lei",
      imagine: "parasinus",
    },
    {
      nume: "ACC 200",
      categorie: "Tuse",
      pretVechi: "35.50 lei",
      pretNou: "29.90 lei",
      imagine: "acc",
    },
    {
      nume: "Nurofen",
      categorie: "Durere",
      pretVechi: "32.00 lei",
      pretNou: "25.99 lei",
      imagine: "nurofen",
    },
    {
      nume: "Panadol",
      categorie: "Febră",
      pretVechi: "21.50 lei",
      pretNou: "17.90 lei",
      imagine: "panadol",
    },
    {
      nume: "Strepsils",
      categorie: "Gât",
      pretVechi: "19.90 lei",
      pretNou: "15.90 lei",
      imagine: "strepsils",
    },
  ];

  return (
    <div className="offer-page">
      <h1>Oferta zilei</h1>

      <div className="offer-grid">
        {oferte.map((med, index) => (
          <div className="offer-card" key={index}>
            <div className="badge">Oferta zilei</div>

            <img src={`/images/${med.imagine}.png`} alt={med.nume} />

            <h3>{med.nume}</h3>
            <p>{med.categorie}</p>

            <p>
              <span style={{ textDecoration: "line-through", marginRight: "10px" }}>
                {med.pretVechi}
              </span>
              <strong>{med.pretNou}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}