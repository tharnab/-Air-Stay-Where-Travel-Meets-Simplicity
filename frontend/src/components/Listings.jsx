import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Listings() {
  let [allListings, setallListings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/v1/listings").then((res) => {
      setallListings(res.data);
    });
  }, []);

  return (
    <div className="container">
      {allListings.map((listing) => {
        return (
          <div className="row" key={listing._id}>
            <Link to={`/listings/${listing._id}`}>
            {listing.title}
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export default Listings;
