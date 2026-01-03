import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Listings() {
  let [allListings, setallListings] = useState([]);
  let [ loading, setLoading ] = useState(true);
  let [ error, setError ] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/api/v1/listings").then((res) => {
      setallListings(res.data);
      setLoading(false);
    }).catch((e) => {
      setError(`Error fetching listing: ${e.message}`);
      setLoading(false);
    })
  }, []);

  if(loading) return <div>Loading ....</div>
  if(error) return <div>Error: {error}</div>
  if(!allListings) return <div>No listing found 😫</div>

  return (
    <div className="container mt-5">
      <div className="row g-5">
        {allListings.map((listing) => {
          return (
            <div key={listing._id} className="col-lg-4 col-md-6 col-sm-12">
              <Link to={`/listings/${listing._id}`} className='text-decoration-none'>
                <div
                  className="card shadow-sm hover-shadow"
                  style={{ width: "100%", height: "30rem", border: "none", transition: 'all 0.3s ease', borderRadius: "30px 30px 30px 30px" }}
                >
                  <img
                    src={listing.image}
                    className="card-img-top"
                    style={{
                      objectFit: "cover",
                      height: "25rem",
                      width: '100%',
                      borderRadius: "30px 30px 0 0",
                    }}
                    alt="listing image"
                  />
                  <div className="card-body p-2">
                    <div className="ps-3 pt-1">
                      <h5 className=" mb-0" style={{ color: "#433c69", fontWeight: 500 }}>
                      {listing.title}
                    </h5>
                    <p style={{fontWeight: '450'}}>₹ {listing.price ? listing.price.toLocaleString('en-IN'): '0'}/-</p>
                    </div>
                    
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Listings;
