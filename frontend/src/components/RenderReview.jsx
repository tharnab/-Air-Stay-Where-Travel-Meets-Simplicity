import { useState } from 'react';

function RenderReview({ reviews, onDeleteReview, deleteLoading, loading, error }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (reviewId) => {
    setDeletingId(reviewId);
    await onDeleteReview(reviewId);
    setDeletingId(null);
  };

  if (loading) return <div>Loading reviews...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!reviews || reviews.length === 0) return <div>No reviews found 😫</div>;

  return (
    <div className="container">
      <div className="row">
        {reviews.map((review) => {
          if (!review) return null;
          
          return (
            <div key={review._id} className="mb-4 p-3 border rounded">
              <i className="fa-regular fa-circle-user fa-sm" style={{color: "#7a6bc8"}}></i>
              <p>Arnab Chakraborty</p>
              <div className="row">
                {review.comment || "No comment"}
              </div>
              
              <div className="row mt-2">
                <button 
                  className="btn btn-danger btn-sm col ms-3 me-3"
                  onClick={() => handleDelete(review._id)}
                  disabled={deletingId === review._id || deleteLoading}
                >
                  {deletingId === review._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RenderReview;