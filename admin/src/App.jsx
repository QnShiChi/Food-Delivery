import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import { Routes, Route } from "react-router-dom";
import Add from "./pages/Add/Add";
import List from "./pages/List/List";
import Orders from "./pages/Orders/Orders";
import { ToastContainer } from "react-toastify";
import useGoToTop from "../../shared/hooks/useGoToTop";
import GoToTopButton from "../../frontend/src/components/GoToTopButton/GoToTopButton";
import Edit from "./pages/Edit/Edit";

const App = () => {
  const url = "http://localhost:4000";

  const { goToTop, handleGoToTop } = useGoToTop();

  return (
    <div>
      <ToastContainer />
      {goToTop && <GoToTopButton handleGoToTop={handleGoToTop} />}
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />

        <Routes>
          <Route path="/add" element={<Add url={url} />} /> 
          <Route path="/list" element={<List url={url} />} />
          <Route path="/orders" element={<Orders url={url} />} />
          <Route path="/edit/:idFood" element={<Edit url={url} />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
