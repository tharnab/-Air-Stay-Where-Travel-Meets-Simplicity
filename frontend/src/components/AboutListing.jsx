import useListing from "../hooks/useListing";
import useDeleteListing from "../hooks/useDeleteListing";
import { useParams, Link } from "react-router-dom";

function AboutListing() {
  const { id } = useParams();
  const { listing, loading, error } = useListing(id);
  const {
    deleteListing,
    loading: deleteLoading,
    error: deleteError,
  } = useDeleteListing();

  const handleDelete = async () => {
    if (window.confirm("You sure want to delete the listing ?"));
    await deleteListing(id);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!listing) return <div>Listing not found</div>;

  return (
    <div className="container specific-listing">
      <div className="row ">
        <h2 className="mb-3" style={{fontWeight: '550', color: '#2b2547ff'}}>{listing.title}</h2>
        <div className="col-lg-12 ">
          <img
            src={listing.image}
            className="mt-3 mb-4 ms-5"
            style={{
              borderRadius: "15px",
              width: "65%",
              height: "25rem",
              objectFit: "cover",
              textAlign: "center",
            }}
            alt="listing-image"
          />

          <div className="ms-5">
            <p>
              owned by{" "}
              <i>
                <b>Arnab</b>
              </i>
            </p>
            <p className=" mb-3" style={{ paddingRight: "15.5rem" }}>
              {listing.description}
            </p>
            <p className=" mb-3">
              ₹{" "}
              {listing.price
                ? listing.price.toLocaleString("en-IN")
                : "Price not metioned"}
              /-
            </p>
            <p className=" mb-3">
              located in,{" "}
              <i style={{ fontWeight: "500" }}>{listing.location}</i>
            </p>
            <p style={{ fontWeight: "500" }}>{listing.country}</p>
          </div>
        </div>
      </div>

      <div className="row mt-4 ms-5">
        <Link
          to={`/listings/${listing._id}/edit`}
          style={{ textDecoration: "none", width: "10%", }}
          className="btn btn-outline-lavender me-3  btn-transform"
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          disabled={deleteLoading}
          className="btn btn-outline-danger"
          style={{ width: "10%" }}
        >
          {deleteLoading ? "Deleting..." : "Delete"}
        </button>
        {deleteError && <div>Error: {deleteError}</div>}
      </div>
    </div>
  );
}

export default AboutListing;
