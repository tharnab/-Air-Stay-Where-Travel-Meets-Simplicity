import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

function CreateListing() {
  let [formData, setFormData] = useState({
    title: "",
    image: "",
    description: "", // Added missing field
    price: "",
    location: "",
    country: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Listing data: ", formData);

    try {
      const response = await axios.post(
        "http://localhost:8000/api/v1/listings/add_new_listing",
        formData
      );
      console.log('Listing added successfully: ', response.data);
      navigate("/listings");
    } catch (e) {
      console.error(
        `Error adding new listing: ${e.response?.data?.message || "Error adding details of the listing"}`
      );
    }
  };

  return (
    <div className="container">
      <div className="row">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              name='title'
              value={formData.title} // Fixed value
              onChange={handleChange}
              placeholder='Title of the listing'
              
            />
          </div>

          <div className="mb-3">
            <label htmlFor="image" className="form-label">
              Image
            </label>
            <input
              type="text"
              className="form-control"
              id="image"
              name='image'
              value={formData.image} // Add value binding
              onChange={handleChange}
              placeholder='Image url'
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              className="form-control"
              id="description"
              name='description'
              value={formData.description} // Add value binding
              onChange={handleChange}
              placeholder='write something about your listing'
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="price" className="form-label">
              Price
            </label>
            <input
              type="number"
              className="form-control"
              id="price"
              name='price'
              value={formData.price} // Add value binding
              onChange={handleChange}
              placeholder='1500 e.g.,'
            />
          </div>

          <div className="mb-3">
            <label htmlFor="location" className="form-label">
              Location
            </label>
            <input
              type="text"
              className="form-control"
              id="location"
              name='location'
              value={formData.location} // Add value binding
              onChange={handleChange}
              placeholder='Where it is located?'
            />
          </div>

          <div className="mb-3">
            <label htmlFor="country" className="form-label">
              Country
            </label>
            <input
              type="text"
              className="form-control"
              id="country"
              name='country'
              value={formData.country} // Add value binding
              onChange={handleChange}
              placeholder='Country'
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateListing;