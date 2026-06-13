import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ItemList from "./pages/ItemList";
import ItemDetail from "./pages/ItemDetail";

function App() {
  return (
    <BrowserRouter>
      <header>
        <h1>Bidding Tool</h1>
        <nav>
          <Link to="/">Items</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ItemList />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
