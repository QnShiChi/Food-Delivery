import React, { useContext } from "react";
import "../FootItem/FootItem.css";
import { assets } from "../../assets/assets";
import StoreContext from "../../Context/StoreContext";

const FootItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="foot-item">
      <div className="foot-item__wrap-image">
        <img className="foot-item__image" src={image} alt="" />
        {!cartItems[id] ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="add"
          />
        ) : (
          <div className="foot-item__counter">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="remove"
            />
            <p className="foot-item__counter-value">{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="add"
            />
          </div>
        )}
      </div>
      <div className="foot-item__info">
        <div className="foot-item__rating">
          <p className="foot-item__name">{name}</p>
          <img
            className="foot-item__stars-icon"
            src={assets.rating_starts}
            alt=""
          />
        </div>
        <p className="foot-item__desc">{description}</p>
        <p className="foot-item__price">{price}</p>
      </div>
    </div>
  );
};

export default FootItem;
