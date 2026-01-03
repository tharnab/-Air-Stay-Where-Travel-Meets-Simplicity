import { useState, useEffect } from "react";
import axios from "axios";

function useReviews(id) {
  let [reviews, setReviews] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(null);
  let [deleteLoading, setDeleteLoading] = useState(false);
  let [deleteError, setDeleteError] = useState(null);

  let [addError, setAddError] = useState(null);
  let [addLoading, setAddloading] = useState(false);

  useEffect(() => {
    if (!id || id === undefined) {
      setError("no valid ID proved");
      setLoading(false);
      return;
    }
    fetchReviews();
  }, [id]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:8000/api/v1/listings/${id}/reviews`
      );
      setReviews(res.data.reviews);
      setError(null);
    } catch (error) {
      setError(`Error fetching reviews: ${error.message}`)
    } finally {
      setLoading(false);
    }
  };

  const addReview = async (reviewData) => {
    setAddError(null);
    setAddloading(true);
    try {
      const response = await axios.post(
        `http://localhost:8000/api/v1/listings/${id}/reviews`, reviewData
      );

      // Optimistically add the new review to the beginning of the list
      setReviews((prevReviews) => [response.data.review, ...prevReviews]);
      return { success: true, review: response.data.review};
    } catch (error) {
      const errorMsg = `Error adding review: ${error.response?.data?.message || error.message}`;
      setAddError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setAddloading(false);
    }
  }

  const deleteReview = async (reviewId) => {
    setDeleteError(null);
    setDeleteLoading(true);

    try {
      await axios.delete(
        `http://localhost:8000/api/v1/listings/${id}/reviews/${reviewId}`
      );

      setReviews((prevReviews) =>
        prevReviews.filter((review) => review._id !== reviewId)
      );
      return { success: true };
    } catch (error) {
      const errorMsg = `Error deleting review :${
        error.response?.data?.message || error.messsage
      }`;
      setDeleteError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setDeleteLoading(false);
    }
  };

  return { reviews, loading, error, deleteReview, deleteError, deleteLoading,addReview, addError, addLoading };
}

export default useReviews;
