import { useState, useEffect } from "react";
import axios from "axios";

function useListing(id) {
  const [listing, setlisting] = useState([]);
  const [loading, setloading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    if (!id || id === undefined) {
      setError("no valid ID proved");
      setloading(false);
      return;
    }

    axios
      .get(`http://localhost:8000/api/v1/listings/${id}`)
      .then((res) => {
        setlisting(res.data);
        console.log(res.data);
        setloading(false);
      })
      .catch((error) => {
        setError(`Error fetching listing : ${error}`);
        setloading(false);
      });
  }, [id]);
  return { listing, loading, error };
}

export default useListing;
