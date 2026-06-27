import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function History() {
  const [retete, setRetete] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "retete"));

      const lista = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setRetete(lista);
    };

    fetchData();
  }, []);

  const reteteSortate = [...retete].sort((a, b) => {
    if (sortOrder === "asc") {
      return new Date(a.data) - new Date(b.data);
    }

    return new Date(b.data) - new Date(a.data);
  });

  return (
    <div className="history-page">
      <div className="history-header">
        <h1>Istoric rețete</h1>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="sort-select"
        >
          <option value="desc">Cele mai noi</option>
          <option value="asc">Cele mai vechi</option>
        </select>
      </div>

      {retete.length === 0 ? (
        <p className="empty-text">Nu există rețete salvate.</p>
      ) : (
        <div className="history-grid">
          {reteteSortate.map((reteta) => (
            <div key={reteta.id} className="history-card">
              <div className="history-top">
                <h3>Rețetă</h3>
                <span className="history-badge">
                  {reteta.medicamente?.length || 0} medicamente
                </span>
              </div>

              <p className="history-date">
                {new Date(reteta.data).toLocaleString("ro-RO", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

              <div className="history-section">
                <strong>Medicamente:</strong>

                <div className="history-tags">
                  {Array.isArray(reteta.medicamente) ? (
                    reteta.medicamente.map((med, index) => (
                      <span key={index}>{med}</span>
                    ))
                  ) : (
                    <span>{reteta.medicamente}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}