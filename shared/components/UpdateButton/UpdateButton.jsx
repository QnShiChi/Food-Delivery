import React from "react";
import "../UpdateButton/UpdateButton.css";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const UpdateButton = ({ onUpdate }) => {
  const MySwal = withReactContent(Swal);

  const handleUpdate = () => {
    MySwal.fire({
      title: "Confirm Update",
      text: "Are you sure you want to update this item?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#28a745",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, update it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        onUpdate();
        MySwal.fire(
          "Updated!",
          "The item has been successfully updated.",
          "success"
        );
      }
    });
  };
  return (
    <button onClick={handleUpdate} type="button" className="edit__button">
      Update
    </button>
  );
};

export default UpdateButton;
