import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  return (
    <>
      <Header setPage={setPage} cartCount={cart.length} />

      {page === "cart" ? (
        <Cart cart={cart} />
      ) : (
        <Home cart={cart} setCart={setCart} />
      )}

      <Footer />
    </>
  );
}

export default App;