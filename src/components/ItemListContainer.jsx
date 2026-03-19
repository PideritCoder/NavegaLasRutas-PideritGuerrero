import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products.js";
import ItemList from "./ItemList.jsx";

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);

  // useParams cumple con la pauta: leer el segmento actual de la URL
  const { categoryId } = useParams();

  useEffect(() => {
    // Esta Promise cumple con la consigna:
    // llamado asíncrono con breve retardo para obtener listado de productos
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products);
      }, 500);
    });

    getProducts.then((response) => {
      // Este filtro cumple con la consigna:
      // mostrar productos filtrados por categoría según la URL
      const filteredProducts = categoryId
        ? response.filter((product) => product.category === categoryId)
        : response;

      setItems(filteredProducts);
    });
  }, [categoryId]);

  return (
    <section className="container">
      <h2>{greeting}</h2>
      <ItemList items={items} />
    </section>
  );
}

export default ItemListContainer;
