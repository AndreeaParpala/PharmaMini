import { useEffect, useState } from "react";

export default function Favorite() {
  const [favorite, setFavorite] = useState([]);

  useEffect(() => {
    const salvate = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(salvate);
  }, []);

  const stergeFavorit = (name) => {
    const actualizate = favorite.filter((produs) => produs.name !== name);
    setFavorite(actualizate);
    localStorage.setItem("favorite", JSON.stringify(actualizate));
  };

  return (
    <div className="offer-page">
      <h1></h1>
      <h1>Favoritele mele</h1>
     
      {favorite.length === 0 ? (
        <p>Nu ai produse favorite momentan.</p>
      ) : (
        <div className="offer-grid">
          {favorite.map((produs, index) => (
            <div className="offer-card" key={index}>
              {produs.image && (
                <img src={`/images/${produs.image}.png`} alt={produs.name} />
              )}

              <h3>{produs.name}</h3>
              <p>
                <strong>{produs.category}</strong>
              </p>
              <p>{produs.description}</p>

              <button
                className="reserve-btn"
                onClick={() => stergeFavorit(produs.name)}
              >
                Elimină din favorite
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}