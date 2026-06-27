import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";

export default function ChatFarmacie() {
  const [mesaj, setMesaj] = useState("");
  const [mesaje, setMesaje] = useState([]);

  const userEmail = auth.currentUser?.email;

  useEffect(() => {
    const q = query(collection(db, "mesaje"), orderBy("data", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((m) => m.conversatieId === userEmail);

      setMesaje(lista);
    });

    return () => unsubscribe();
  }, [userEmail]);

  const trimiteMesaj = async () => {
    if (mesaj.trim() === "") return;

    await addDoc(collection(db, "mesaje"), {
      text: mesaj,
      email: userEmail,
      rol: "user",
      conversatieId: userEmail,
      data: serverTimestamp(),
    });

    setMesaj("");
  };

  return (
    <div className="prescription-page">
      <h1>Support</h1>

      <div className="prescription-card">
        <div className="chat-box">
          {mesaje.map((m) => (
            <div
              key={m.id}
              className={m.rol === "admin" ? "chat-admin" : "chat-user"}
            >
              <strong>{m.rol === "admin" ? "Farmacie" : "Tu"}</strong>
              <p>{m.text}</p>
            </div>
          ))}
        </div>

        <div className="prescription-input-row">
          <input
            type="text"
            placeholder="Scrie mesajul..."
            value={mesaj}
            onChange={(e) => setMesaj(e.target.value)}
          />

          <button className="add-btn" onClick={trimiteMesaj}>
            Trimite
          </button>
        </div>
      </div>
    </div>
  );
}