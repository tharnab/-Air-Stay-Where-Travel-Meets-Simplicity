import { Listing } from "../models/listingModel.js";
import { Review } from "../models/reviewModel.js";
import httpStatus from "http-status";

//for read all reviews
const readReview = async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
      return res.status(httpStatus.NOT_FOUND).json({
        message: "Listing not found",
      });
    }

    res.status(httpStatus.OK).json({
      message: "Fetching reviews success",
      reviews: listing.reviews,
    });
  } catch (e) {
    console.error(`Error message: ${e.message}`);
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Some error occoured",
    });
  }
};

//to update a existing review
const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(httpStatus.NOT_FOUND).json({
        message: "Review not found",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "rating must be between 1 to 5",
      });
    }

    const updatedReview = await Review.findByIdAndUpdate(
      reviewId,
      {
        ...(rating && { rating }),
        ...(comment && { comment }),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(httpStatus.OK).json({
      message: "review updated successfully",
      updatedReview: updatedReview,
    });
  } catch (e) {
    console.error(`Error: ${e.message}`);
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Error updating review",
    });
  }
};

//for posting a review
const postReview = async (req, res) => {
  try {
    const { id } = req.params;
    let { rating, comment } = req.body;

    if (!rating || !comment) {
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "Rating and comment are required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "Rating must be between 1 to 5",
      });
    }

    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(httpStatus.NOT_FOUND).json({
        message: "Listing not found",
      });
    }

    let newReview = new Review({
      comment: comment,
      rating: rating,
    });

    listing.reviews.push(newReview);

    await listing.save();
    await newReview.save();

    res
      .status(httpStatus.OK)
      .json({ message: "New review saved", review: newReview });
  } catch (e) {
    console.error(`Error: ${e.message}`);
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Something went wrong",
      error: e.message,
    });
  }
};

const destroyReview = async (req, res) => {
  try {
    const { reviewId, id } = req.params;

    const listing = await Listing.findById(id);
    const review = await Review.findById(reviewId);
    if (!listing) {
      return res.status(httpStatus.NOT_FOUND).json({
        message: "listing not found",
      });
    }
    if (!review) {
      return res.status(httpStatus.NOT_FOUND).json({
        message: `review not found for ${listing.title}`,
      });
    }

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    const destroyedReview = await Review.findByIdAndDelete(reviewId);
    res.status(httpStatus.OK).json({
      message: `Review deleted successfully`,
      destroyedReview: destroyedReview,
    });
  } catch (e) {
    console.error(`Error: ${e.message}`);
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Something went wrong",
      error: e.message,
    });
  }
};

export { destroyReview, postReview, readReview, updateReview };
