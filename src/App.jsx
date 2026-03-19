import React from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      {/* NavBar visible de forma permanente, como pide la pauta */}
      <NavBar />

      <main className="main-content">
        <Routes>
          {/* Ruta del catálogo principal */}
          <Route
            path="/"
            element={<ItemListContainer greeting="Catálogo principal de zapatillas" />}
          />

          {/* Ruta dinámica para categorías, como pide la consigna */}
          <Route
            path="/category/:categoryId"
            element={<ItemListContainer greeting="Zapatillas por categoría" />}
          />

          {/* Ruta dinámica para detalle de producto */}
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
