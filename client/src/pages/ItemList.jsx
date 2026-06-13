import React, { useEffect, useState } from "react";
import { fetchItems } from "../api";
import ItemCard from "../components/ItemCard";
import ItemForm from "../components/ItemForm";

export default function ItemList() {
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    try {
      const data = await fetchItems();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div>
      <h2>Items</h2>
      <ItemForm onCreate={loadItems} />
      <div className="items-list">
        {items.map((it) => (
          <ItemCard key={it._id} item={it} />
        ))}
      </div>
    </div>
  );
}
