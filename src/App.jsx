import { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PrescriptionCheck from "./pages/PrescriptionCheck";
import AssistantAI from "./pages/AssistantAI";
import History from "./pages/History";
import Catalog from "./pages/Catalog";
import Offer from "./pages/Offer";
import BeautyCare from "./pages/BeautyCare";
import Favorite from "./pages/Favorite";
import Login from "./pages/Login";
import ChatFarmacie from "./pages/ChatFarmacie";
import AdminChat from "./pages/AdminChat";
import LoyaltyCard from "./pages/LoyaltyCard";
function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
   
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>Se încarcă...</p>;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/verificare-reteta" element={<PrescriptionCheck />} />
          <Route path="/asistent-ai" element={<AssistantAI />} />
          <Route path="/istoric" element={<History />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/oferta-zilei" element={<Offer />} />
          <Route path="/BeautyCare" element={<BeautyCare />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/chat-farmacie" element={<ChatFarmacie />} />
          <Route path="/admin-chat" element={<AdminChat />} />
          <Route path="/loialitate" element={<LoyaltyCard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;