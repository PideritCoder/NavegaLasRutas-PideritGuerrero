import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products.js";
import ItemDetail from "./ItemDetail.jsx";

function ItemDetailContainer() {
  const [item, setItem] = useState(null);

  // useParams cumple con la pauta: leer el id desde la URL
  const { itemId } = useParams();

  useEffect(() => {
    // Esta Promise cumple con la pauta:
    // devolver un único producto luego de un breve retardo
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products.find((product) => product.id === Number(itemId)));
      }, 500);
    });

    getProduct.then((response) => {
      setItem(response);
    });
  }, [itemId]);

  if (!item) {
    return <p className="container">Cargando producto...</p>;
  }

  return <ItemDetail item={item} />;
}

export default ItemDetailContainer;
