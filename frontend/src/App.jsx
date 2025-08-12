import React, { useState } from "react";
import "./base/reset/reset.css";
import NavBar from "./components/NavBar/NavBar";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import GoToTopButton from "./components/GoToTopButton/GoToTopButton";
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import useGoToTop from "../../shared/hooks/useGoToTop";
import Verify from "./pages/Verify/Vefiry";
import MyOrders from "./pages/MyOrders/MyOrders";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { goToTop, handleGoToTop } = useGoToTop();

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className="app">
        <NavBar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/myorders" element={<MyOrders />} />
        </Routes>
        {goToTop && <GoToTopButton handleGoToTop={handleGoToTop} />}
      </div>
      <Footer />
    </>
  );
};

export default App;
