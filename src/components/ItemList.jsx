import React from "react";
import Item from "./Item.jsx";

function ItemList({ items }) {
  return (
    <div className="item-list">
      {/* map() y key cumplen exactamente con la pauta */}
      {items.map((item) => (
        <Item key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ItemList;
