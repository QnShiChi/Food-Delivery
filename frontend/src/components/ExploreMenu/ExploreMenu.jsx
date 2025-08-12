import "../ExploreMenu/ExploreMenu.css";

import { menu_list } from "../../assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1 className="explore-menu__heading">Explore our menu</h1>
      <p className="explore-menu__desc">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt atque
        odio rerum placeat optio iusto sint, quia dolorum ab voluptatem!
      </p>
      <ul className="explore-menu__list">
        {menu_list.map((item, index) => {
          return (
            <li
              onClick={(prev) =>
                setCategory(prev === item.menu_name ? "ALL" : item.menu_name)
              }
              key={index}
              className="explore-menu__item"
            >
              <img
                className={`${
                  category === item.menu_name ? "active" : ""
                } explore-menu__item-img`}
                src={item.menu_image}
                alt=""
              />
              <p className="explore-menu__item-name">{item.menu_name}</p>
            </li>
          );
        })}
      </ul>
      <hr />
    </div>
  );
};

export default ExploreMenu;
