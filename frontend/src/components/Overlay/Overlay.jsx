import React from "react";
import "../Overlay/Overlay.css";

const Overlay = ({ handleClose }) => {
  return <div onClick={handleClose} className="overlay"></div>;
};

export default Overlay;
