import React from "react";
import { useState, useContext, useEffect } from "react";
import "../MyOrders/MyOrders.css";
import StoreContext from "../../Context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/assets";

const MyOrders = () => {
  const { token } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/order/userorders`,
      {},
      { headers: { token } }
    );

    setData(response.data.data);
    console.log(response.data.data);
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="myOrders">
      <h2>My orders</h2>
      <div className="myOrders__container">
        {data.map((order, index) => {
          return (
            <div key={index} className="myOrders__order">
              <img src={assets.parcel_icon} alt="" />
              <div>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + ", ";
                  }
                })}
              </div>
              <p>${order.amount}.00</p>
              <p>Items: {order.items.length}</p>
              <p>
                <span>&#x25cf;</span>
                <b>{order.status}</b>
              </p>
              <button onClick={fetchOrders}>Track order</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;
