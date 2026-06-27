import { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [eroare, setEroare] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setEroare("");

    try {
      await signInWithEmailAndPassword(auth, email, parola);
    } catch (error) {
      setEroare("Email sau parolă incorectă.");
    }
  };
const creeazaCont = async (e) => {
  e.preventDefault();

  try {
    await createUserWithEmailAndPassword(auth, email, parola);
    alert("Cont creat cu succes!");
  } catch (error) {
    alert("Eroare la crearea contului: " + error.message);
  }
};
  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleLogin}>
        <h1>Autentificare</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Parolă"
          value={parola}
          onChange={(e) => setParola(e.target.value)}
        />

        {eroare && <p className="login-error">{eroare}</p>}

        <button type="submit">Login</button>
        <button type="button" onClick={creeazaCont}>
  Creează cont
</button>
      </form>
    </div>
  );
}