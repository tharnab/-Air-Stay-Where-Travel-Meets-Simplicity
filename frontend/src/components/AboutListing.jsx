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
    <div className="container">
      <div className="row">
        <h1>{listing.title}</h1>
        <h3>{listing.description}</h3>
        <p>{listing.price}</p>
        <p>{listing.location}</p>
        <p>{listing.country}</p>
      </div>

      <div className="row">
        <Link to={`/listings/${listing._id}/edit`}>Edit</Link>
        &nbsp;
        <button onClick={handleDelete} disabled={deleteLoading}>
          {deleteLoading ? "Deleting..." : "Delete"}
        </button>
        {deleteError && <div className="error">Error: {deleteError}</div>}
      </div>
    </div>
  );
}

export default AboutListing;
