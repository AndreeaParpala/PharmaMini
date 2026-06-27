import { useState } from "react";

import { db, auth } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function PrescriptionCheck() {
  const [medicamentInput, setMedicamentInput] = useState("");
  const [listaReteta, setListaReteta] = useState([]);
  const [rezultat, setRezultat] = useState([]);

  const adaugaMedicament = () => {
    if (medicamentInput.trim() === "") return;

    setListaReteta([...listaReteta, medicamentInput.trim()]);
    setMedicamentInput("");
  };

  const stergeMedicament = (index) => {
    setListaReteta(listaReteta.filter((_, i) => i !== index));
  };

const verificaMedicamente = async () => {
  let rezultate = [];

  const querySnapshot = await getDocs(collection(db, "medicines"));
  const medicamente = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  listaReteta.forEach((med) => {
    const gasit = medicamente.find(
      (m) => m.name.toLowerCase() === med.toLowerCase()
    );

    if (gasit) {
      if (gasit.stock > 0) {
        rezultate.push({
          name: gasit.name,
          status: "disponibil",
          message: `Disponibil în stoc `,
          stock: gasit.stock,
          category: gasit.category,
          alternatives: [],
        });
      } else {
        const alternative = medicamente.filter(
          (m) =>
            m.category === gasit.category &&
            m.stock > 0 &&
            m.name !== gasit.name
        );

        rezultate.push({
          name: gasit.name,
          status: "indisponibil",
          message: "Nu este în stoc",
          stock: 0,
          category: gasit.category,
          alternatives: alternative,
        });
      }
    } else {
      rezultate.push({
        name: med,
        status: "inexistent",
        message: "Medicamentul nu există în catalog",
        stock: null,
        category: "-",
        alternatives: [],
      });
    }
  });

  setRezultat(rezultate);

  try {
    await addDoc(collection(db, "retete"), {
      medicamente: listaReteta,
      rezultat: rezultate,
      data: new Date().toISOString(),
      userEmail: auth.currentUser?.email || "",
    });

    console.log("Rețeta a fost salvată în istoric.");
  } catch (error) {
    console.error("Eroare la salvarea rețetei:", error);
  }
};

  return (
    <div className="prescription-page">
      <div className="prescription-hero">
        <h1>
          Verificare rețetă
          <span className="tooltip-wrapper">
            <span className="info-tooltip">
              ?
              <span className="tooltip-content">
                <strong>Cum funcționează?</strong>
                <p>1. Introduci medicamentele de pe rețetă.</p>
                <p>2. Sistemul caută fiecare produs în catalog.</p>
                <p>
                  3. Dacă un medicament lipsește, sunt afișate alternative din
                  aceeași categorie.
                </p>
              </span>
            </span>
          </span>
        </h1>
      </div>

      <div className="prescription-layout">
        <div className="prescription-card">
          <h2>Adaugă medicamente</h2>
          <p className="card-description">
            Scrie fiecare medicament separat, apoi apasă pe „Adaugă”.
          </p>

          <div className="prescription-input-row">
            <input
              type="text"
              placeholder="Ex: Parasinus"
              value={medicamentInput}
              onChange={(e) => setMedicamentInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && adaugaMedicament()}
            />

            <button className="add-btn" onClick={adaugaMedicament}>
              Adaugă
            </button>
          </div>

          <div className="added-header">
            <h3>Medicamente adăugate</h3>
            <span>{listaReteta.length} produse</span>
          </div>

          {listaReteta.length === 0 ? (
            <p className="empty-text">Nu ai adăugat încă medicamente.</p>
          ) : (
            <div className="medicine-list">
              {listaReteta.map((med, index) => (
                <div className="medicine-pill" key={index}>
                  <span>{med}</span>
                  <button onClick={() => stergeMedicament(index)}>×</button>
                </div>
              ))}
            </div>
          )}

          <button
            className="check-btn"
            onClick={verificaMedicamente}
            disabled={listaReteta.length === 0}
          >
            Verifică rețeta
          </button>
        </div>
      </div>

      {rezultat.length > 0 && (
        <div className="results-section">
          <h2>Rezultate verificare</h2>

          <div className="results-grid">
            {rezultat.map((r, index) => (
              <div key={index} className={`result-card ${r.status}`}>
                <div className="result-top">
                  <h3>{r.name}</h3>
                  <span className="status-badge">
                    {r.status === "disponibil"
                      ? "Disponibil"
                      : r.status === "indisponibil"
                      ? "Lipsă stoc"
                      : "Inexistent"}
                  </span>
                </div>

                <p className="result-message">{r.message}</p>

                <div className="result-details">
                  <p>
                    <strong>Stoc:</strong>{" "}
                    {r.stock !== null ? r.stock : "N/A"}
                  </p>
                  <p>
                    <strong>Categorie:</strong> {r.category}
                  </p>
                  <p>
                    
                  </p>
                </div>

                {r.alternatives.length > 0 && (
                  <div className="alternatives-box">
                    <strong>Alternative recomandate:</strong>
                    <div>
                      {r.alternatives.map((alt, i) => (
                        <span key={i}>
                          {alt.name} - stoc {alt.stock}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}