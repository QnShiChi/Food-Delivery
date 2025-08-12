import React from "react";
import "../GoToTopButton/GoToTopButton.css";

const GoToTopButton = ({ handleGoToTop }) => {
  return (
    <button onClick={handleGoToTop} className="goToTop-button">
      Go To Top
    </button>
  );
};

export default GoToTopButton;
