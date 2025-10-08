import useListing from "../hooks/useListing";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EditListing() {
  const navigate = useNavigate();
  let { id } = useParams();
  let { listing, loading, error } = useListing(id); // Added loading and error

  const [formData, setFormData] = useState({
    title: "",
    image: "",
    description: "",
    price: "",
    location: "",
    country: "",
  });

  const [validated, setValidated] = useState(false);

  useEffect(() => {
    if (listing) {
      setFormData({
        title: listing.title || "",
        image: listing.image || "",
        description: listing.description || "",
        price: listing.price || "",
        location: listing.location || "",
        country: listing.country || "",
      });
    }
  }, [listing]);

  const handleChange = (e) => {
    const { name, value } = e.target; // Changed from id to name
    setFormData((prev) => ({
      ...prev,
      [name]: value, // Use name instead of id
    }));
  };

  const handleSubmit = async (e) => {
    const form = e.currentTarget;

    // Bootstrap validation
    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
    } else {
      e.preventDefault();
      console.log("Form data to update: ", formData);

      try {
        const response = await axios.patch(
          `http://localhost:8000/api/v1/listings/${id}`,
          formData
        );
        console.log(`Listing updated successfully: ${response.data}`);
        navigate(`/listings/${id}`);
      } catch (e) {
        console.error(
          `Error updating listing: ${
            e.response?.data?.message || "Error updating details of the listing"
          }`
        );
      }
    }

    setValidated(true);
  };

  // Add loading state
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container specific-listing">
      <div className="row">
        <h3 className="mb-3" style={{ fontWeight: "550", color: "#2b2547ff" }}>
          Edit listing
        </h3>
        <form
          onSubmit={handleSubmit}
          className={`d-flex justify-content-center flex-column flex-wrap ms-4 mt-3 needs-validation ${
            validated ? "was-validated" : ""
          }`}
          noValidate
        >
          <div className="mb-3 w-75">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              name="title" // Added name attribute
              value={formData.title}
              onChange={handleChange}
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
              Image URL
            </label>
            <input
              type="url" // Changed to url type for better validation
              className="form-control"
              id="image"
              name="image" // Added name attribute
              value={formData.image}
              onChange={handleChange}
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
              name="description" // Added name attribute
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              minLength={15}
              maxLength={1000}
              pattern="[A-Za-z0-9\s]{3,100}"
            ></textarea>
            <div className="invalid-feedback">
              Description must contain 15-1000 words (letters, numbers, spaces
              only){" "}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3" style={{ width: "37.59%" }}>
              {" "}
              {/* Fixed column classes */}
              <label htmlFor="price" className="form-label">
                Price
              </label>
              <input
                type="number"
                className="form-control"
                id="price"
                name="price" // Added name attribute
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="1"
                required
              />
              <div className="invalid-feedback">
                Price must be a positive number
              </div>
            </div>

            <div className="col-md-6 mb-3" style={{ width: "37.59%" }}>
              {" "}
              {/* Fixed column classes */}
              <label htmlFor="location" className="form-label">
                Location
              </label>
              <input
                type="text"
                className="form-control"
                id="location"
                name="location" // Added name attribute
                value={formData.location}
                onChange={handleChange}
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
              name="country" // Added name attribute
              value={formData.country}
              onChange={handleChange}
              required
              minLength={4}
              maxLength={56}
              pattern="[A-Za-zÀ-ÿ0-9\s\-'\.\,\(\)\&]+" 
            />
            <div className="invalid-feedback">Country name should be valid</div>
          </div>

          <button
            type="submit"
            className="btn btn-lavender mt-4" // Changed to btn-primary
            style={{ width: "150px" }} // Better to use fixed width or btn size class
          >
            Update Listing
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditListing;
