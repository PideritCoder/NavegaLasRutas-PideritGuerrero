import React from "react";
import { Link } from "react-router-dom";

function Item({ item }) {
  return (
    <article className="card">
      <h3>{item.name}</h3>
      <p>Categoría: {item.category}</p>
      <p>Precio: ${item.price}</p>

      {/* Link al detalle del producto, como pide la consigna */}
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </article>
  );
}

export default Item;
