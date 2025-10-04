import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function useDeleteListing() {
  let [loading, setloading] = useState(false);
  let [error, setError] = useState(null);
  const navigate = useNavigate();

  const deleteListing = async (id) => {
    setloading(true);
    setError(null);

    try {
      await axios.delete(`http://localhost:8000/api/v1/listings/${id}`);
      navigate("/listings");
      return { success: true };
    } catch (e) {
      const errorMessage =
        error.message?.data?.response || "Failed to delete listing";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setloading(false);
    }
  };

  return { deleteListing, loading, error };
}

export default useDeleteListing;
