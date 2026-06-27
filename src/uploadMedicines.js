import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

const medicamente = [
  { name: "Parasinus", category: "Răceală", stock: 10, price: 22.99, image: "parasinus" },
  { name: "ACC 200", category: "Tuse", stock: 5, price: 29.9, image: "acc" },
  { name: "Nurofen", category: "Durere", stock: 0, price: 25.99, image: "nurofen" },
  { name: "Panadol", category: "Febră", stock: 7, price: 17.9, image: "panadol" },
  { name: "Strepsils", category: "Gât", stock: 3, price: 15.9, image: "strepsils" },
  { name: "Coldrex", category: "Răceală", stock: 8, price: 43.5, image: "coldrex" },
  { name: "Fervex", category: "Răceală", stock: 4, price: 19.99, image: "fervex" },
  { name: "Aerius", category: "Alergii", stock: 6, price: 36.99, image: "aerius" },
  { name: "Claritin", category: "Alergii", stock: 0, price: 45.6, image: "claritin" },
  { name: "Zyrtec", category: "Alergii", stock: 9, price: 29.99, image: "zyrtec" },
  { name: "Tantum Verde", category: "Gât", stock: 5, price: 62.99, image: "tantum" },
  { name: "Septolete", category: "Gât", stock: 2, price: 28.99, image: "septolete" },
  { name: "Enterol", category: "Digestiv", stock: 11, price: 32.99, image: "enterol" },
  { name: "Smecta", category: "Digestiv", stock: 0, price: 34.99, image: "smecta" },
  { name: "Imodium", category: "Digestiv", stock: 6, price: 25, image: "imodium" },
  { name: "No-Spa", category: "Antispastic", stock: 7, price: 42.99, image: "nospa" },
  { name: "Ketonal", category: "Durere", stock: 3, price: 27.99, image: "ketonal" },
  { name: "Diclofenac", category: "Durere", stock: 4, price: 55.99, image: "diclofenac" },
  { name: "Olynth", category: "Nas", stock: 8, price: 38.99, image: "olynth" },
  { name: "Bixtonim", category: "Nas", stock: 5, price: 25.99, image: "bixtonim" }
];

export const uploadMedicines = async () => {
  try {
    for (let med of medicamente) {
      await addDoc(collection(db, "medicines"), med);
    }
    console.log("✅ Medicamente adăugate!");
  } catch (error) {
    console.error("❌ Eroare:", error);
  }
};