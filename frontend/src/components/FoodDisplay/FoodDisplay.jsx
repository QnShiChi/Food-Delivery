import React from "react";
import { useEffect } from "react";
import "../FoodDisplay/FoodDisplay.css";
import FootItem from "../FootItem/FootItem";
import getProducts from "../../../../admin/src/utils/getProducts";

const FoodDisplay = ({ category }) => {
  const { list, fetchList } = getProducts();

  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div className="food-display" id="food-display">
      <h2 className="food-display__heading">Top dishes near you</h2>
      <ul className="food-display__list">
        {list.map((item, index) => {
          if (category === item.category || category === "ALL") {
            return (
              <FootItem
                key={index}
                id={item._id}
                name={item.name}
                price={item.price}
                description={item.description}
                image={`${import.meta.env.VITE_BACKEND_URL}/images/${
                  item.image
                }`}
              />
            );
          }
        })}
      </ul>
    </div>
  );
};

export default FoodDisplay;
