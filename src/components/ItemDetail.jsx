import React from "react";
import ItemCount from "./ItemCount.jsx";

function ItemDetail({ item }) {
  return (
    <section className="container card-detail">
      <h2>{item.name}</h2>
      <p>Categoría: {item.category}</p>
      <p>Precio: ${item.price}</p>
      <p>{item.description}</p>

      {/* Esta interfaz cumple con la consigna:
          posteriormente permitirá agregar unidades al carrito */}
      <ItemCount />
    </section>
  );
}

export default ItemDetail;
