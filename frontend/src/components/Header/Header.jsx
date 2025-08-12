import React from "react";
import "../Header/Header.css";

const Header = () => {
  return (
    <div className="header">
      <img src="/header_img.png" alt="" className="header__banner" />
      <div className="header-contents">
        <h2>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum, quia.
        </h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
          omnis atque tempore similique, unde nemo eaque voluptates aliquam quos
          placeat.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
