import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Card from "./components/card/Card";
import Deteil from "./pages/deteil/Deteil";
import Deteill from "./pages/deteill/Deteill";
import Cardd from "./components/cardd/Cardd";
import Box from "./components/box/Box";
import Ticher from "./pages/ticher/Ticher";
import Value from "./pages/value/Value";
import Boxx from "./components/boxx/Boxx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/card" element={<Card />} />
          <Route path="/deteil" element={<Deteil />} />
          <Route path="/deteill" element={<Deteill />} />
          <Route path="/cardd" element={<Cardd />} />
          <Route path="/box" element={<Box />} />
          <Route path="/ticher" element={<Ticher />} />
          <Route path="/value" element={<Value />} />
          <Route path="/boxx" element={<Boxx />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}
  
export default App;
