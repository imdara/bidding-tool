import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchItem, fetchBidsForItem, socket } from "../api";
import BidForm from "../components/BidForm";

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [bids, setBids] = useState([]);

  const load = async () => {
    const it = await fetchItem(id);
    setItem(it);
    const bs = await fetchBidsForItem(id);
    setBids(bs);
  };

  useEffect(() => {
    load().catch(console.error);
    const handler = (data) => {
      if (data.itemId === id) {
        // reload bids and item
        load().catch(console.error);
      }
    };
    socket.on("newBid", handler);
    return () => {
      socket.off("newBid", handler);
    };
  }, [id]);

  if (!item) return <div>Loading...</div>;

  return (
    <div>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <p>Current Bid: ${item.currentBid}</p>
      <p>Max Threshold: ${item.maxBidThreshold}</p>

      <h3>Place a bid</h3>
      <BidForm itemId={id} onBidPlaced={() => load().catch(console.error)} />

      <h3>Recent Bids</h3>
      <ul>
        {bids.map((b) => (
          <li key={b._id}>
            {b.bidderName} — ${b.amount} (
            {new Date(b.createdAt).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
}
