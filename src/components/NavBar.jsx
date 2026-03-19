import React from "react";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Tienda de Zapatillas</h1>

      {/* Estos Link cumplen con la pauta: navegación sin recarga */}
      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/category/running">Running</Link>
        <Link to="/category/urbanas">Urbanas</Link>
        <Link to="/category/basket">Basket</Link>
      </div>
    </nav>
  );
}

export default NavBar;
