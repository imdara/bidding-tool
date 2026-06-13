import axios from "axios";
import { io } from "socket.io-client";

const API_ROOT = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
export const api = axios.create({ baseURL: API_ROOT });

export const socket = io(
  import.meta.env.VITE_SOCKET_URL || "http://localhost:3000",
  { autoConnect: true },
);

export async function fetchItems() {
  const res = await api.get("/items");
  return res.data;
}

export async function fetchItem(id) {
  const res = await api.get(`/items/${id}`);
  return res.data;
}

export async function createItem(payload) {
  const res = await api.post("/items", payload);
  return res.data;
}

export async function placeBid(payload) {
  const res = await api.post("/bids", payload);
  return res.data;
}

export async function fetchBidsForItem(itemId) {
  const res = await api.get(`/bids/item/${itemId}`);
  return res.data;
}
