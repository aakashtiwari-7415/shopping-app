import React from 'react';
import Navbar from './component/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './page/Home';
import Cart from './page/Cart';

function App() {
  return (
    <div>
      <div>
        <Navbar/>
      </div>
      <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      </div>
    </div>
  );
}

export default App;
