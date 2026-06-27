import { useEffect, useState } from "react";

export default function BeautyCare() {
  const [categorieSelectata, setCategorieSelectata] = useState("Toate");
  const [favorite, setFavorite] = useState([]);

  useEffect(() => {
    const salvate = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(salvate);
  }, []);

  const toggleFavorite = (produs) => {
    const exista = favorite.some((fav) => fav.name === produs.name);

    let favoriteActualizate;

    if (exista) {
      favoriteActualizate = favorite.filter((fav) => fav.name !== produs.name);
    } else {
      favoriteActualizate = [...favorite, produs];
    }

    setFavorite(favoriteActualizate);
    localStorage.setItem("favorite", JSON.stringify(favoriteActualizate));
  };

  const produse = [
    {
      name: "Ser coreean cu acid hialuronic",
      category: "Cosmetice coreene",
      stock: 6,
      description: "Hidratează intens și redă elasticitatea pielii.",
      image: "ser-coreean",
    },
    {
      name: "Mască facială coreeană",
      category: "Cosmetice coreene",
      stock: 10,
      description: "Efect rapid de hidratare și revitalizare.",
      image: "masca-faciala-coreeana",
    },
    {
      name: "Șampon anti-mătreață",
      category: "Îngrijirea scalpului",
      stock: 7,
      description: "Reduce mătreața și calmează scalpul.",
      image: "sampon-anti-matreata",
    },
    {
      name: "Loțiune pentru scalp",
      category: "Îngrijirea scalpului",
      stock: 5,
      description: "Stimulează regenerarea scalpului.",
      image: "lotiune-scalp",
    },
    {
      name: "Cremă hidratantă",
      category: "Îngrijire ten",
      stock: 12,
      description: "Hidratează zilnic pielea.",
      image: "crema-hidratanta",
    },
    {
      name: "Gel de curățare",
      category: "Îngrijire ten",
      stock: 8,
      description: "Curăță delicat tenul.",
      image: "gel-de-curatare",
    },
    {
      name: "Loțiune de corp",
      category: "Îngrijire corp",
      stock: 11,
      description: "Hidratează pielea.",
      image: "lotiune-de-corp",
    },
    {
      name: "Cremă de mâini",
      category: "Îngrijire corp",
      stock: 7,
      description: "Protejează pielea.",
      image: "crema-de-maini",
    },
    {
      name: "Cremă SPF 50",
      category: "Protecție solară",
      stock: 9,
      description: "Protecție ridicată împotriva UV.",
      image: "crema-spf-50",
    },
    {
      name: "Loțiune after sun",
      category: "Protecție solară",
      stock: 6,
      description: "Calmează pielea după expunere.",
      image: "lotiune-after-sun",
    },
    {
      name: "Ulei de argan",
      category: "Produse naturale",
      stock: 5,
      description: "Hrănește pielea și părul.",
      image: "ulei-de-argan",
    },
    {
      name: "Cremă bio",
      category: "Produse naturale",
      stock: 4,
      description: "Fără parabeni, potrivită pentru piele sensibilă.",
      image: "crema-bio",
    },
    {
  name: "Ser cu vitamina C",
  category: "Îngrijire ten",
  stock: 9,
  description: "Iluminează tenul și reduce petele pigmentare.",
  image: "ser-vitamina-c",
},
{
  name: "Mască purifiantă cu argilă",
  category: "Îngrijire ten",
  stock: 6,
  description: "Curăță porii și reduce excesul de sebum.",
  image: "masca-argila",
},
{
  name: "Spray pentru volum păr",
  category: "Îngrijirea scalpului",
  stock: 8,
  description: "Oferă volum și rezistență firului de păr.",
  image: "spray-volum",
},
{
  name: "Balsam regenerant",
  category: "Îngrijirea scalpului",
  stock: 7,
  description: "Repară firul de păr deteriorat.",
  image: "balsam-regenerant",
},
{
  name: "Gel de duș hidratant",
  category: "Îngrijire corp",
  stock: 14,
  description: "Curăță delicat și hidratează pielea.",
  image: "gel-dus",
},
{
  name: "Exfoliant corporal",
  category: "Îngrijire corp",
  stock: 5,
  description: "Îndepărtează celulele moarte ale pielii.",
  image: "exfoliant",
},
{
  name: "Spray SPF 50",
  category: "Protecție solară",
  stock: 10,
  description: "Protecție solară ușor de aplicat.",
  image: "spray-spf",
},
{
  name: "Stick protecție solară",
  category: "Protecție solară",
  stock: 6,
  description: "Ideal pentru zone sensibile.",
  image: "stick-spf",
},
{
  name: "Ulei de cocos natural",
  category: "Produse naturale",
  stock: 9,
  description: "Hidratează pielea și părul.",
  image: "ulei-cocos",
},
{
  name: "Gel aloe vera",
  category: "Produse naturale",
  stock: 11,
  description: "Calmează și regenerează pielea.",
  image: "aloe-vera",
},
{
  name: "Spray cu protectie solara",
  category: "Protecție solară",
  stock: 18,
  description: "Potrivit pentru pielea sensibila.",
  image: "spray-solar",
},
{
  name: "Crema pentru ten cu melci",
  category: "Ingrijire ten",
  stock: 7,
  description: "Calmează și regenerează pielea.",
  image: "crema-melci",
}
  ];

  const categorii = [
    "Toate",
    "Cosmetice coreene",
    "Îngrijirea scalpului",
    "Îngrijire ten",
    "Îngrijire corp",
    "Protecție solară",
    "Produse naturale",
  ];

  const produseFiltrate = produse.filter((produs) =>
    categorieSelectata === "Toate" ? true : produs.category === categorieSelectata
  );

  return (
    <div className="offer-page">
      <h1>Beauty & Care</h1>

      <div className="filter-buttons">
        {categorii.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategorieSelectata(cat)}
            className={categorieSelectata === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="offer-grid">
        {produseFiltrate.map((produs, index) => (
          <div className="offer-card" key={index}>
            <button className="favorite-btn" onClick={() => toggleFavorite(produs)}>
              {favorite.some((fav) => fav.name === produs.name) ? "❤️" : "♡"}
            </button>

            <img src={`/images/${produs.image}.png`} alt={produs.name} />

            <h3>{produs.name}</h3>

            <p>
              <strong>{produs.category}</strong>
            </p>

            <p>{produs.description}</p>

            <p>
              <strong>Stoc:</strong>{" "}
              <span style={{ color: produs.stock > 0 ? "green" : "red" }}>
                {produs.stock > 0 ? produs.stock : "Indisponibil"}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}