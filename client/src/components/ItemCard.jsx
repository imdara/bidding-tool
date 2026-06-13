import React from "react";
import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <div className="item-card">
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p>Current Bid: ${item.currentBid}</p>
      <p>Max Threshold: ${item.maxBidThreshold}</p>
      <Link to={`/items/${item._id}`}>View</Link>
    </div>
  );
}
