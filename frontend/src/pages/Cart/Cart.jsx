import React, { useContext, useEffect } from "react";
import "../Cart/Cart.css";
import StoreContext from "../../Context/StoreContext";
import { useNavigate } from "react-router-dom";
import getProducts from "../../../../admin/src/utils/getProducts";

const Cart = () => {
  const { cartItems, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext);

  const navigate = useNavigate();

  const { list, fetchList } = getProducts();

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items__title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className="cart-items__title cart-items__item">
                  <img
                    className="cart-items__image"
                    src={`${import.meta.env.VITE_BACKEND_URL}/images/${
                      item.image
                    }`}
                    alt=""
                  />
                  <p className="cart-items__name">{item.name}</p>
                  <p className="cart-items__price">{item.price}</p>
                  <p className="cart-items__quantity">{cartItems[item._id]}</p>
                  <p className="cart-items__total">
                    {item.price * cartItems[item._id]}
                  </p>
                  <p
                    onClick={() => removeFromCart(item._id)}
                    className="cart-items__remove-icon"
                  >
                    X
                  </p>
                </div>
                <hr />
              </div>
            );
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart total: </h2>
          <div>
            <div className="cart-total__details">
              <p>Subtotal</p>
              <p>{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total__details">
              <p>Delivery fee/</p>
              <p>{getTotalCartAmount() > 0 ? 2 : 0}</p>
            </div>
            <hr />
            <div className="cart-total__details">
              <b>Total</b>
              <b>{getTotalCartAmount() > 0 ? getTotalCartAmount() + 2 : 0}</b>
            </div>
          </div>
          <button onClick={() => navigate("/order")}>
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cart-promoCode">
          <div>
            <p>If you have promo code, Enter it here!</p>
            <div className="cart-promoCode__input">
              <input type="text" name="" id="" placeholder="promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
