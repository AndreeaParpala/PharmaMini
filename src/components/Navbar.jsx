import { Link } from "react-router-dom";
import { useState } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
  <div className="nav-left">
    <h2>💊 PharmaMini</h2>
  </div>

  <div className="nav-center">
    <Link to="/">Acasă</Link>
    <Link to="/verificare-reteta">Rețetă</Link>
    <Link to="/istoric">Istoric</Link>
    <Link to="/catalog">Produse</Link>
    <Link to="/oferta-zilei">Oferta zilei</Link>
    <Link to="/BeautyCare">Beauty</Link>
    
  </div>

  <div className="nav-right">
    <div className="user-menu">
      <div className="user-icon" onClick={() => setOpen(!open)}>
        👤
      </div>

     {open && (
  <div className="dropdown">
    <p className="user-email">
      {auth.currentUser?.email}
    </p>
 <Link to="/loialitate" className="dropdown-link">
      <span>Card de fidelitate</span>
    </Link>
    <Link to="/favorite" className="dropdown-link">
      
      <span>Favorite</span>
    </Link>

    <button onClick={() => signOut(auth)}>
      Logout
    </button>
  </div>
)}
    </div>
  </div>
</nav>
  );
}