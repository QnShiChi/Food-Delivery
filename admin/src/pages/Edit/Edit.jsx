import { useParams } from "react-router-dom";
import { useEffect, useState, useNavigate } from "react";
import "../Edit/Edit.css";
import axios from "axios";
import { toast } from "react-toastify";
import UpdateButton from "../../../../shared/components/UpdateButton/UpdateButton";

const Edit = ({ url }) => {
  const { idFood } = useParams();
  const [image, setImage] = useState(null);
  const [currentFoodData, setCurrentFoodData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const response = await axios.get(`${url}/api/food/edit/${idFood}`);
        if (response.data.success) {
          const foodData = response.data.data;
          setCurrentFoodData({
            name: foodData.name,
            description: foodData.description,
            price: foodData.price,
            category: foodData.category,
            image: foodData.image,
          });
        } else {
          toast.error("Can't find this food");
        }
      } catch (error) {
        toast.error("Error fetching food");
      }
    };

    fetchFood();
  }, [idFood, url]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentFoodData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();

      formData.append("name", currentFoodData.name);
      formData.append("description", currentFoodData.description);
      formData.append("price", currentFoodData.price);
      formData.append("category", currentFoodData.category);
      formData.append("oldImage", currentFoodData.image);

      if (image) {
        formData.append("image", image);
      }

      await axios.put(`${url}/api/food/edit/${idFood}`, formData);
      toast.success("Food updated successfully");
    } catch (error) {
      toast.error("Failed to update");
    }
  };

  return (
    <form className="edit__form">
      <label className="edit__label">Upload Image</label>
      <label htmlFor="image">
        <img
          src={
            image
              ? URL.createObjectURL(image)
              : `${import.meta.env.VITE_BACKEND_URL}/images/${
                  currentFoodData.image
                }`
          }
          alt=""
        />
      </label>
      <input
        type="file"
        onChange={handleFileChange}
        id="image"
        hidden
        className="edit__input"
      />

      <label className="edit__label">Product Name</label>
      <input
        type="text"
        name="name"
        value={currentFoodData.name}
        onChange={handleInputChange}
        className="edit__input"
      />

      <label className="edit__label">Product Description</label>
      <textarea
        name="description"
        value={currentFoodData.description}
        onChange={handleInputChange}
        className="edit__textarea"
      />

      <div className="edit__row">
        <div className="edit__group">
          <label className="edit__label">Product category</label>
          <select
            name="category"
            className="edit__select"
            value={currentFoodData.category}
            onChange={handleInputChange}
          >
            <option value="Salad">Salad</option>
            <option value="Rolls">Rolls</option>
            <option value="Deserts">Deserts</option>
            <option value="Sandwich">Sandwich</option>
            <option value="Cake">Cake</option>
            <option value="Pure Veg">Pure Veg</option>
            <option value="Pasta">Pasta</option>
            <option value="Noodles">Noodles</option>
          </select>
        </div>
        <div className="edit__group">
          <label className="edit__label">Product price</label>
          <input
            type="text"
            name="price"
            value={currentFoodData.price}
            onChange={handleInputChange}
            className="edit__input"
          />
        </div>
      </div>

      <UpdateButton onUpdate={handleSubmit} />
    </form>
  );
};

export default Edit;
