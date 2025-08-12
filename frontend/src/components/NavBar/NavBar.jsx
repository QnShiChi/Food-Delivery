import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../NavBar/NavBar.css";
import { assets } from "../../assets/assets";
import StoreContext from "../../Context/StoreContext";

const NavBar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("Home");

  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  return (
    <div className="navbar">
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("Home")}
          className={`${menu === "Home" ? "active" : ""} navbar-menu__item`}
        >
          Home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("Menu")}
          className={`${menu === "Menu" ? "active" : ""} navbar-menu__item`}
        >
          Menu
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("Mobile-app")}
          className={`${
            menu === "Mobile-app" ? "active" : ""
          } navbar-menu__item`}
        >
          Mobile-app
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("Contact us")}
          className={`${
            menu === "Contact us" ? "active" : ""
          } navbar-menu__item`}
        >
          Contact us
        </a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" className="navbar-search-icon" />
        <Link to="/cart" className="navbar-basket-icon">
          <img src={assets.basket_icon} alt="" />
          {getTotalCartAmount() > 0 && <div className="dot"></div>}
        </Link>
        {!token ? (
          <button
            onClick={() => setShowLogin(true)}
            className="sign-in-button btn"
          >
            Sign in
          </button>
        ) : (
          <div className="navbar__profile">
            <img src={assets.profile_icon} alt="Profile image" />
            <ul className="navbar__profile-dropdown">
              <Link to="/myorders">
                <li>
                  <img src={assets.bag_icon} alt="" />
                  <p>Orders</p>
                </li>
              </Link>
              <br />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
