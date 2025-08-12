import React, { useState } from "react";
import Header from "../../components/Header/Header";
import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";

import "../Home/Home.css";

const Home = () => {
  const [category, setCategory] = useState("ALL");

  const url = "http://localhost:4000";

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} url={url} />
    </div>
  );
};

export default Home;
