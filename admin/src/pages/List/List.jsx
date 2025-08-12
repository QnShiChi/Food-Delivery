import React from "react";
import "../List/List.css";
import { useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import DeleteButton from "../../../../shared/components/DeleteButton/DeleteButton";
import EditButton from "../../../../shared/components/EditButton/EditButton";
import { Link } from "react-router-dom";

import getProducts from "../../utils/getProducts";

const List = ({ url }) => {
  const { list, fetchList } = getProducts();

  const removeFoodItem = async (foodId) => {
    const response = await axios.post(`${url}/api/food/remove`, {
      id: foodId,
    });
    if (response.data.success) {
      await fetchList();
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All food List</p>
      <div className="list-table">
        <div className="list-table__format list-table__title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
      </div>
      {list.map((item, index) => {
        return (
          <div key={index} className="list-table__format">
            <img src={`${url}/images/${item.image}`} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>{item.price}</p>
            <div className="list__row">
              <Link to={`/edit/${item._id}`}>
                <EditButton />
              </Link>
              <DeleteButton onDelete={() => removeFoodItem(item._id)} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default List;
