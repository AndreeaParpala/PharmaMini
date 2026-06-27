import { useEffect, useState } from "react";
import { collection, getDocs, doc, updateDoc, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import emailjs from "@emailjs/browser";
const detaliiMedicamente = {
  Parasinus: {
    descriere: "Medicament pentru simptome de răceală și gripă.",
    utilizare: "Se utilizează conform prospectului sau recomandării farmacistului.",
    reactii: "Pot apărea greață, amețeli sau reacții alergice rare.",
  },
  "ACC 200": {
    descriere: "Mucolitic utilizat pentru tuse productivă.",
    utilizare: "Se utilizează conform prospectului, de obicei dizolvat în apă.",
    reactii: "Pot apărea tulburări gastrointestinale sau reacții alergice.",
  },
  Nurofen: {
    descriere: "Antiinflamator și analgezic pe bază de ibuprofen.",
    utilizare: "Se utilizează pentru durere, febră sau inflamație, conform prospectului.",
    reactii: "Poate provoca dureri gastrice, greață, amețeli sau iritații digestive.",
  },
  Panadol: {
    descriere: "Analgezic și antipiretic pe bază de paracetamol.",
    utilizare: "Se utilizează pentru durere și febră, conform prospectului.",
    reactii: "Reacții alergice rare; supradozarea poate afecta ficatul.",
  },
  Strepsils: {
    descriere: "Pastile pentru calmarea durerilor în gât.",
    utilizare: "Se dizolvă lent în gură, conform prospectului.",
    reactii: "Pot apărea iritații locale sau reacții alergice.",
  },
  Coldrex: {
    descriere: "Medicament pentru simptome de răceală și gripă.",
    utilizare: "Se utilizează conform prospectului, de obicei sub formă de plic.",
    reactii: "Poate provoca somnolență, palpitații sau reacții alergice.",
  },
  Fervex: {
    descriere: "Pulbere pentru simptome de răceală și gripă.",
    utilizare: "Se administrează dizolvat în apă, conform prospectului.",
    reactii: "Poate provoca somnolență, uscăciunea gurii sau amețeli.",
  },
  Aerius: {
    descriere: "Antihistaminic utilizat pentru simptome alergice.",
    utilizare: "Se utilizează conform prospectului, de obicei o dată pe zi.",
    reactii: "Pot apărea oboseală, uscăciunea gurii sau dureri de cap.",
  },
  Claritin: {
    descriere: "Antihistaminic utilizat pentru rinită alergică și urticarie.",
    utilizare: "Se utilizează conform prospectului.",
    reactii: "Pot apărea dureri de cap, somnolență sau uscăciunea gurii.",
  },
  Zyrtec: {
    descriere: "Antialergic pe bază de cetirizină.",
    utilizare: "Se utilizează pentru alergii, conform prospectului.",
    reactii: "Poate provoca somnolență, amețeli sau uscăciunea gurii.",
  },
  "Tantum Verde": {
    descriere: "Anti-inflamator local pentru dureri în gât.",
    utilizare: "Se utilizează local, conform formei farmaceutice și prospectului.",
    reactii: "Pot apărea senzație de arsură, amorțeală locală sau iritații.",
  },
  Septolete: {
    descriere: "Pastile pentru calmarea durerilor și iritațiilor în gât.",
    utilizare: "Se dizolvă lent în gură, conform prospectului.",
    reactii: "Pot apărea iritații locale sau reacții alergice.",
  },
  Enterol: {
    descriere: "Probiotic folosit frecvent în episoade de diaree.",
    utilizare: "Se utilizează conform prospectului.",
    reactii: "Foarte rar pot apărea reacții alergice sau disconfort abdominal.",
  },
  Smecta: {
    descriere: "Medicament utilizat în diaree și disconfort digestiv.",
    utilizare: "Se administrează dizolvat în apă, conform prospectului.",
    reactii: "Poate provoca constipație.",
  },
  Imodium: {
    descriere: "Antidiareic pe bază de loperamidă.",
    utilizare: "Se utilizează conform prospectului, pentru episoade de diaree.",
    reactii: "Poate provoca constipație, amețeli sau greață.",
  },
  "No-Spa": {
    descriere: "Antispastic utilizat pentru crampe și dureri abdominale.",
    utilizare: "Se utilizează conform prospectului sau recomandării medicului.",
    reactii: "Pot apărea amețeli, greață sau scăderea tensiunii.",
  },
  Ketonal: {
    descriere: "Antiinflamator utilizat pentru dureri moderate sau intense.",
    utilizare: "Se utilizează conform recomandării medicului sau prospectului.",
    reactii: "Poate provoca dureri gastrice, greață sau iritații digestive.",
  },
  Diclofenac: {
    descriere: "Antiinflamator utilizat pentru dureri musculare și articulare.",
    utilizare: "Se utilizează local sau oral, în funcție de formă, conform prospectului.",
    reactii: "Poate provoca iritații cutanate sau digestive, în funcție de administrare.",
  },
  Olynth: {
    descriere: "Decongestionant nazal pentru nas înfundat.",
    utilizare: "Se utilizează nazal, conform prospectului, pe perioade scurte.",
    reactii: "Poate provoca uscăciune nazală, iritație sau senzație de arsură.",
  },
  Bixtonim: {
    descriere: "Spray nazal utilizat pentru congestie nazală.",
    utilizare: "Se utilizează conform prospectului.",
    reactii: "Poate provoca iritații nazale sau uscăciune locală.",
  },
};

export default function Catalog() {
  const [medicamente, setMedicamente] = useState([]);
  const [medSelectat, setMedSelectat] = useState(null);
  const [favorite, setFavorite] = useState([]);

  useEffect(() => {
    const fetchMedicamente = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "medicines"));

        const lista = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));

        setMedicamente(lista);
      } catch (error) {
        console.error("Eroare la citire medicamente:", error);
      }
    };

    fetchMedicamente();
  }, []);

  useEffect(() => {
    const salvate = JSON.parse(localStorage.getItem("favorite")) || [];
    setFavorite(salvate);
  }, []);

  const adaugaPuncteLoialitate = () => {
    const puncteCurente = Number(localStorage.getItem("puncte")) || 0;
    localStorage.setItem("puncte", String(puncteCurente + 10));
  };

  const rezervaMedicament = async (e, med) => {
  e.stopPropagation();

  if (med.stock <= 0) {
    alert("Produsul nu este disponibil în stoc.");
    return;
  }

  try {
    const medRef = doc(db, "medicines", med.id);

    await updateDoc(medRef, {
      stock: med.stock - 1,
    });

    setMedicamente((prev) =>
      prev.map((item) =>
        item.id === med.id ? { ...item, stock: item.stock - 1 } : item
      )
    );

    adaugaPuncteLoialitate();

    await emailjs.send(
      "service_h31xxig",
      "template_z1u4u1i",
      {
        product_name: med.name,
      },
      "cE8dlVP1YZ6pnu71E"
    );

    alert(
      `${med.name} a fost rezervat în magazin. Veți primi un email de confirmare.`
    );
  } catch (error) {
    console.error("Eroare la rezervare:", error);
    alert("A apărut o eroare la rezervare.");
  }
};

  const notificaStoc = async (e, med) => {
    e.stopPropagation();

    try {
      await addDoc(collection(db, "notificariStoc"), {
        medicament: med.name,
        produsId: med.id,
        data: new Date().toISOString(),
        status: "în așteptare",
      });

      alert(`Te vom notifica atunci când ${med.name} revine în stoc.`);
    } catch (error) {
      console.error("Eroare notificare:", error);
      alert("A apărut o eroare. Încearcă din nou.");
    }
  };

  const toggleFavorite = (e, produs) => {
    e.stopPropagation();

    const exista = favorite.some((fav) => fav.name === produs.name);

    const actualizat = exista
      ? favorite.filter((fav) => fav.name !== produs.name)
      : [...favorite, produs];

    setFavorite(actualizat);
    localStorage.setItem("favorite", JSON.stringify(actualizat));
  };

  return (
    <div className="offer-page">
      <h1>Catalog medicamente</h1>

    <div className="offer-grid">
      {medicamente.map((med) => {
        const detalii = detaliiMedicamente[med.name];

          return (
            <div
              key={med.id}
              className={`offer-card flip-card ${
                medSelectat === med.id ? "flipped" : ""
              }`}
              onClick={() =>
                setMedSelectat(medSelectat === med.id ? null : med.id)
              }
            >
              <div className="card-inner">
                <div className="card-front">
                  <button
                    className="favorite-btn"
                    onClick={(e) => toggleFavorite(e, med)}
                  >
                    {favorite.some((fav) => fav.name === med.name) ? "❤️" : "♡"}
                  </button>

                  <img src={`/images/${med.image}.png`} alt={med.name} />

                  <h3>{med.name}</h3>

                  <p>{med.category}</p>

                  <p>
                    <strong>Preț:</strong> {med.price} RON
                  </p>

                  <p>
                    <strong>Stoc:</strong>{" "}
                    <span
                      style={{
                        color:
                          med.stock === 0
                            ? "red"
                            : med.stock < 5
                            ? "orange"
                            : "green",
                        fontWeight: "600",
                      }}
                    >
                      {med.stock === 0
                        ? "Indisponibil"
                        : med.stock < 5
                        ? "Stoc redus"
                        : "Disponibil"}
                    </span>
                  </p>

                  {med.stock > 0 ? (
                    <button
                      className="reserve-btn"
                      onClick={(e) => rezervaMedicament(e, med)}
                    >
                      Rezervă în magazin
                    </button>
                  ) : (
                    <button
                      className="notify-btn"
                      onClick={(e) => notificaStoc(e, med)}
                    >
                      Notifică-mă când revine în stoc
                    </button>
                  )}
                </div>

                <div className="card-back">
                  <h3>{med.name}</h3>

                  <p>
                    <strong>Ce este:</strong>{" "}
                    {detalii?.descriere || "Informație indisponibilă."}
                  </p>

                  <p>
                    <strong>Utilizare:</strong>{" "}
                    {detalii?.utilizare || "Consultați prospectul."}
                  </p>

                  <p>
                    <strong>Reacții adverse:</strong>{" "}
                    {detalii?.reactii || "Pot apărea reacții adverse."}
                  </p>

                  <small>Click pe card pentru a reveni.</small>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}