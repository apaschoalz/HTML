import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Placeholder from './pages/Placeholder';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<OrderSuccess />} />

          <Route path="/search" element={<Placeholder title="Busca" />} />
          <Route path="/orders" element={<Placeholder title="Meus Pedidos" />} />
          <Route path="/profile" element={<Placeholder title="Perfil" />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
