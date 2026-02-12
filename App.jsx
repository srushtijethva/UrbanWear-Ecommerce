import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Route, Router, Routes } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Products from "./Component/Products";
import Cart from "./Component/Cart";

function App() {
  const [count, setCount] = useState(0);
  const [cart, setCart] = useState([]);

const addToCart = (p) => {
  const exist = cart.find(item => item.id === p.id);

  if (exist) {
    setCart(
      cart.map(item =>
        item.id === p.id 
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  } else {
    setCart([...cart, { ...p, qty: 1 }]);
  }
};

const increase = (id) => {
  setCart(
    cart.map(item =>
      item.id === id 
        ? { ...item, qty: item.qty + 1 }
        : item
    )

  );

};

const decrease = (id) => {
  setCart(
    cart
      .map(item =>
        item.id === id 
          ? { ...item, qty: item.qty - 1 }
          : item
      )
      .filter(item => item.qty > 0)
  );
};

const total = cart.reduce(
  (sum, item) => sum + item.price * item.qty,
  0
);
  
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products addToCart={addToCart} />} />
      </Routes>
      <Cart cart={cart} removeFromCart={removeFromCart} increase={increase} decrease={decrease} total={total}/>
    </>
  );
}

export default App;
