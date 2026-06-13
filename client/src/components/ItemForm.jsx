import React, { useState } from "react";
import { createItem } from "../api";

export default function ItemForm({ onCreate }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startingPrice, setStartingPrice] = useState("");
  const [maxBidThreshold, setMaxBidThreshold] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        name,
        description,
        startingPrice: Number(startingPrice),
        maxBidThreshold: Number(maxBidThreshold),
      };
      await createItem(payload);
      setSuccess("Item created successfully.");
      setName("");
      setDescription("");
      setStartingPrice("");
      setMaxBidThreshold("");
      onCreate && onCreate();
    } catch (err) {
      setError(
        err.response?.data?.error || err.message || "Failed to create item",
      );
    }
  };

  return (
    <form onSubmit={submit} className="form-card item-form">
      <h3>Add new item</h3>
      <div className="form-grid">
        <div className="form-group">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Starting price</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={startingPrice}
            onChange={(e) => setStartingPrice(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Max bid threshold</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={maxBidThreshold}
            onChange={(e) => setMaxBidThreshold(e.target.value)}
            required
          />
        </div>
      </div>
      <button type="submit">Create item</button>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </form>
  );
}
