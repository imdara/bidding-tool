import React, { useState } from "react";
import { placeBid } from "../api";

export default function BidForm({ itemId, onBidPlaced }) {
  const [bidderName, setBidderName] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await placeBid({ itemId, bidderName, amount: Number(amount) });
      setAmount("");
      onBidPlaced && onBidPlaced();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <form onSubmit={submit} className="bid-form">
      <div>
        <input
          placeholder="Your name"
          value={bidderName}
          onChange={(e) => setBidderName(e.target.value)}
          required
        />
      </div>
      <div>
        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>
      <button type="submit">Place Bid</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
