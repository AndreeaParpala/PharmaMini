import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";

export default function AdminChat() {
  const [userSelectat, setUserSelectat] = useState("user1");
  const [mesaj, setMesaj] = useState("");
  const [mesaje, setMesaje] = useState([]);

  const user1Email = "andreea@yahoo.com";

  useEffect(() => {
    const q = query(collection(db, "mesaje"), orderBy("data", "asc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      if (userSelectat === "user1") {
        setMesaje(lista.filter((m) => m.conversatieId === user1Email));
      } else {
        setMesaje([]);
      }
    });

    return () => unsubscribe();
  }, [userSelectat]);

  const trimiteRaspuns = async () => {
    if (mesaj.trim() === "" || userSelectat !== "user1") return;

    await addDoc(collection(db, "mesaje"), {
      text: mesaj,
      email: "farmacie@admin.ro",
      rol: "admin",
      conversatieId: user1Email,
      data: serverTimestamp(),
    });

    setMesaj("");
  };

  return (
    <div className="admin-page">
      <h1>Admin</h1>
      <p className="admin-subtitle"></p>

      <div className="admin-layout">
        <div className="admin-sidebar">
          <h3>Utilizatori</h3>

          <button
            className={userSelectat === "user1" ? "user-active" : ""}
            onClick={() => setUserSelectat("user1")}
          >
            User 1
          </button>

          <button
            className={userSelectat === "user2" ? "user-active" : ""}
            onClick={() => setUserSelectat("user2")}
          >
            User 2
          </button>
        </div>

        <div className="admin-chat-panel">
          <h2>
            {userSelectat === "user1"
              ? "Conversație User 1"
              : "Conversație User 2"}
          </h2>

          <div className="chat-box admin-chat-box">
            {mesaje.length === 0 ? (
              <p>Nu există mesaje.</p>
            ) : (
              mesaje.map((m) => (
                <div
                  key={m.id}
                  className={m.rol === "admin" ? "chat-admin" : "chat-user"}
                >
                  <strong>{m.rol === "admin" ? "Farmacie" : "Client"}</strong>
                  <p>{m.text}</p>
                </div>
              ))
            )}
          </div>

          {userSelectat === "user1" && (
            <div className="admin-reply-row">
              <input
                type="text"
                placeholder="Scrie răspunsul..."
                value={mesaj}
                onChange={(e) => setMesaj(e.target.value)}
              />
              <button onClick={trimiteRaspuns}>Răspunde</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}