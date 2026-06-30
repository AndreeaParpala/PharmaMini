import { useState } from "react";
import { app } from "../firebase";
import { getAI, getGenerativeModel } from "firebase/ai";

export default function AssistantAI() {
  const [intrebare, setIntrebare] = useState("");
  const [raspuns, setRaspuns] = useState("");
  const [loading, setLoading] = useState(false);
  const [categorie, setCategorie] = useState("");

  const ai = getAI(app);
  const model = getGenerativeModel(ai, {
    model: "gemini-2.5-flash-lite",
  });

  const intrebariRapide = [
    "Care este programul farmaciei?",
    "Ce fac dacă un medicament nu este în stoc?",
    "Cum pot rezerva un produs în magazin?",
  ];

  const clasificaIntrebare = (text) => {
    const intrebare = text.toLowerCase();

    if (
      intrebare.includes("program") ||
      intrebare.includes("orar") ||
      intrebare.includes("deschis") ||
      intrebare.includes("închis")
    ) {
      return "Program farmacie";
    }

    if (
      intrebare.includes("locație") ||
      intrebare.includes("locatie") ||
      intrebare.includes("adresă") ||
      intrebare.includes("adresa") ||
      intrebare.includes("unde")
    ) {
      return "Locație farmacie";
    }

    if (
      intrebare.includes("stoc") ||
      intrebare.includes("disponibil") ||
      intrebare.includes("aveți") ||
      intrebare.includes("aveti") ||
      intrebare.includes("indisponibil")
    ) {
      return "Stoc medicamente";
    }
if (
  intrebare.includes("tuse") ||
  intrebare.includes("răceală") ||
  intrebare.includes("raceala") ||
  intrebare.includes("febră") ||
  intrebare.includes("febra") ||
  intrebare.includes("durere") ||
  intrebare.includes("doare") ||
  intrebare.includes("cap") ||
  intrebare.includes("migren") ||
  intrebare.includes("gât") ||
  intrebare.includes("gat") ||
  intrebare.includes("alergie") ||
  intrebare.includes("simptom")
) {
  return "Simptome";
}
   if (
  intrebare.includes("rezerv") ||
  intrebare.includes("rezervare") ||
  intrebare.includes("comand") ||
  intrebare.includes("ridicare")
) {
  return "Rezervare produs";
}

  
    if (
      intrebare.includes("eroare") ||
      intrebare.includes("nu merge") ||
      intrebare.includes("problemă") ||
      intrebare.includes("problema") ||
      intrebare.includes("cont") ||
      intrebare.includes("autentificare")
    ) {
      return "Suport tehnic";
    }

    return "Întrebare generală";
  };

  const intreabaGemini = async (textIntrebare = intrebare) => {
    if (textIntrebare.trim() === "") return;

    const categorieDetectata = clasificaIntrebare(textIntrebare);

    setLoading(true);
    setRaspuns("");
    setIntrebare(textIntrebare);
    setCategorie(categorieDetectata);

    try {
      const result = await model.generateContent(
        `Ești un asistent AI pentru aplicația farmaceutică PharmaMini.

Întrebarea utilizatorului a fost clasificată automat în categoria: ${categorieDetectata}.

Informații despre farmacie:
- Nume: PharmaMini
- Locație: Timișoara, România
- Program: Luni - Vineri, 08:00 - 20:00
- Telefon: +40 123 456 789
- Email: contact@farmacie.ro

Funcționalitățile aplicației:
- verificarea rețetelor;
- consultarea catalogului de medicamente;
- rezervarea produselor în magazin, cu actualizarea automată a stocului;
- salvarea produselor favorite;
- vizualizarea istoricului rețetelor;
- comunicarea cu farmacia prin Support.

Exemple de produse din catalog:
- ACC 200 pentru tuse;
- Parasinus, Coldrex și Fervex pentru răceală;
- Nurofen, Panadol, Ketonal și Diclofenac pentru durere/febră;
- Aerius, Claritin și Zyrtec pentru alergii;
- Strepsils, Tantum Verde și Septolete pentru gât;
- Smecta, Enterol și Imodium pentru probleme digestive;
- Olynth și Bixtonim pentru nas înfundat.

Răspunde în limba română, scurt, clar și practic, în maximum 3-4 propoziții.
Ține cont de categoria detectată pentru a formula un răspuns mai potrivit.
Dacă utilizatorul întreabă despre program, locație, contact, rezervare sau funcționalitățile aplicației, folosește informațiile de mai sus.
Dacă utilizatorul întreabă despre simptome, oferă doar recomandări generale și menționează că trebuie consultat medicul sau farmacistul dacă simptomele sunt severe, persistente, apar reacții adverse, există alergii, sarcină sau afecțiuni cronice.
Nu oferi diagnostic medical și nu recomanda doze exacte.

Întrebarea utilizatorului este: ${textIntrebare}`
      );

      setRaspuns(result.response.text());
    } catch (error) {
      console.error("Eroare AI:", error);
      setRaspuns("A apărut o eroare la generarea răspunsului.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-page">
      <div className="ai-card">
        <div className="ai-header">
          <span className="ai-icon">🤖</span>
          <h1>Asistent AI farmaceutic</h1>
        </div>

        <div className="quick-questions-grid">
          {intrebariRapide.map((item, index) => (
            <button
              key={index}
              className="question-card"
              onClick={() => intreabaGemini(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="ai-input-row">
          <input
            type="text"
            placeholder="Scrie întrebarea ta..."
            value={intrebare}
            onChange={(e) => setIntrebare(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && intreabaGemini()}
          />

          <button onClick={() => intreabaGemini()} disabled={loading}>
            {loading ? "..." : "Întreabă"}
          </button>
        </div>

        {categorie && (
          <div className="ai-category">
            Categoria detectată: <strong>{categorie}</strong>
          </div>
        )}

        {raspuns && (
          <div className="ai-answer">
            <h3>Răspuns AI</h3>
            <p>{raspuns}</p>
          </div>
        )}

        <div className="warning">
          Acest răspuns este informativ și nu înlocuiește sfatul medicului sau al farmacistului.
        </div>
      </div>
    </div>
  );
}