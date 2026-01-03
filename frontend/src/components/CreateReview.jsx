import { useState } from "react";
import { useParams } from "react-router-dom";

function CreateReview({ onReviewAdded, isLoading, error }) { // Add isLoading and error as props
  const { id } = useParams();
  const [formReview, setFormReview] = useState({
    rating: "",
    comment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormReview((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Don't clear the form here - wait for successful submission
    const reviewToSubmit = { ...formReview };
    
    // Call the parent handler
    if (onReviewAdded) {
      await onReviewAdded(reviewToSubmit);
      
      // Only clear the form after successful submission
      setFormReview({
        rating: "",
        comment: "",
      });
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-6 ">
          <h2 className="mb-4">Create Review</h2>

          {/* Show error from parent if it exists */}
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Rating Field */}
            <div className="mb-3">
              <label htmlFor="rating" className="form-label">
                Rating
              </label>
              <select
                className="form-select"
                id="rating"
                name="rating"
                value={formReview.rating}
                onChange={handleChange}
                required
                disabled={isLoading} // Disable when loading
              >
                <option value="">Select Rating</option>
                <option value="1">1 Star</option>
                <option value="2">2 Stars</option>
                <option value="3">3 Stars</option>
                <option value="4">4 Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </div>

            {/* Comment Field */}
            <div className="mb-3">
              <label htmlFor="comment" className="form-label">
                Comment
              </label>
              <textarea
                className="form-control"
                id="comment"
                name="comment"
                rows="4"
                value={formReview.comment}
                onChange={handleChange}
                placeholder="Write your review here..."
                required
                disabled={isLoading} // Disable when loading
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading} // Disable when loading
            >
              {isLoading ? "Submitting..." : "Submit"} {/* Use isLoading prop */}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateReview;