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

  let [loading, setLoading] = useState(false);
  let [error, setError] = useState(null);
  let [validated, setValidated] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    } else {
      e.preventDefault();
      console.log("Form data to update: ", formData);

      setLoading(true);
      setError(null);

      try {
        const response = await axios.post(
          "http://localhost:8000/api/v1/listings/add_new_listing",
          formData
        );
        console.log("Listing added successfully: ", response.data);
        navigate("/listings");
      } catch (e) {
        setLoading(false);
        console.error(
          `Error adding new listing: ${
            e.response?.data?.message || "Error adding details of the listing"
          }`
        );
        setError(`Error in creating listing: ${e.message}`);
      } finally {
        setLoading(false);
      }
    }

    setValidated(true);
  };

  return (
    <div className="container specific-listing">
      <div className="row">
        <h3 className="mb-3" style={{ fontWeight: "550", color: "#2b2547ff" }}>
          Create new listing
        </h3>
        <form
          onSubmit={handleSubmit}
          className={`d-flex justify-content-center flex-column flex-wrap ms-4 mt-3 needs-validation ${
            validated ? "was-validated" : ""
          }`}
          noValidate
        >
          <div className="mb-3 mb-3 w-75 ">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              name="title"
              value={formData.title} // Fixed value
              onChange={handleChange}
              placeholder="Title of the listing"
              required
              minLength={10}
              maxLength={100}
              pattern="[A-Za-z0-9\s]{3,100}"
            />
            <div className="invalid-feedback">
              Title must be 16-100 characters (letters, numbers, spaces only)
            </div>
          </div>

          <div className="mb-3 w-75">
            <label htmlFor="image" className="form-label">
              Image
            </label>
            <input
              type="text"
              className="form-control"
              id="image"
              name="image"
              value={formData.image} // Add value binding
              onChange={handleChange}
              placeholder="Image url"
              required
              pattern="https?://.+"
            />
            <div className="invalid-feedback">
              Please provide a valid http:// or https:// URL
            </div>
          </div>

          <div className="mb-3 w-75">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              value={formData.description} // Add value binding
              onChange={handleChange}
              placeholder="write something about your listing"
              required
              rows="4"
              minLength={15}
              maxLength={1000}
              pattern="[A-Za-z0-9\s]{3,100}"
            ></textarea>
            <div className="invalid-feedback">
              Description must contain 15-1000 words (letters, numbers, spaces
              only)
            </div>
          </div>

          <div className="row">
            <div className=" col-6 mb-3" style={{ width: "37.59%" }}>
              <label htmlFor="price" className="form-label">
                Price
              </label>
              <input
                type="number"
                className="form-control"
                id="price"
                name="price"
                value={formData.price} // Add value binding
                onChange={handleChange}
                placeholder="1500 e.g.,"
                min="0"
                step="1"
                required
              />
              <div className="invalid-feedback">
                Price must be a positive number
              </div>
            </div>

            <div className=" col-6 mb-3" style={{ width: "37.59%" }}>
              <label htmlFor="location" className="form-label">
                Location
              </label>
              <input
                type="text"
                className="form-control"
                id="location"
                name="location"
                value={formData.location} // Add value binding
                onChange={handleChange}
                placeholder="Where it is located?"
                required
                minLength={2}
                maxLength={50}
                pattern="[A-Za-zÀ-ÿ0-9\s\-'\.\,\(\)\&]+" 
              />
              <div className="invalid-feedback">
                Please put a valid location
              </div>
            </div>
          </div>

          <div className="mb-3 w-75">
            <label htmlFor="country" className="form-label">
              Country
            </label>
            <input
              type="text"
              className="form-control"
              id="country"
              name="country"
              value={formData.country} // Add value binding
              onChange={handleChange}
              placeholder="Country"
              required
              minLength={4}
              maxLength={56}
              pattern="[A-Za-zÀ-ÿ0-9\s\-'\.\,\(\)\&]+" 
            />
            <div className="invalid-feedback">Country name should be valid</div>
          </div>

          <button
            type="submit"
            className="btn btn-lavender mt-4"
            style={{ width: "10%" }}
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateListing;
