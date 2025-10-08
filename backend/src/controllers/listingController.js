import httpStatus from "http-status";
import { Listing } from "../models/listingModel.js";

//to create new listing
const addListing = async (req, res) => {
  try {
    const { title, description, image, price, location, country } = req.body;

    if (!title || !description || !price || !location || !country) {
      return res.status(400).json({
        message:
          "Please provide all the necessary details to successfully create a listing",
      });
    }

    const newListing = new Listing({
      title: title?.trim(),
      description: description?.trim(),
      image: image?.trim(),
      price: price,
      location: location?.trim(),
      country: country?.trim(),
    });

    await newListing.save();

    res
      .status(httpStatus.CREATED)
      .json({ message: "Listing successfully created " });
  } catch (e) {
    if (e.name === "ValidationError") {
      const errors = Object.values(e.errors).map((err) => err.message);
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "Validation failed",
        errors: errors,
      });
    }

    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: "Something went wrong",
      error: e.message,
    });
  }
};

//to show all listing
const allListings = async (req, res) => {
  try {
    const listing = await Listing.find({});
    res.json(listing);
  } catch (err) {
    res
      .status(httpStatus.INTERNAL_SERVER_ERROR)
      .json({ error: "error.message" });
  }
};

//to see a particular listing
const showListing = async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
      res.status(httpStatus.NOT_FOUND).json({ message: "Listing not found" });
    }

    res.status(httpStatus.OK).json(listing);
  } catch (e) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ error: e.message });
  }
};

//to update any listing details
const updateListing = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = { ...req.body };
    if (updateData.title) updateData.title = updateData.title.trim();
    if (updateData.description)
      updateData.description = updateData.description.trim();
    if (updateData.image) updateData.image = updateData.image.trim();
    if (updateData.location) updateData.location = updateData.location.trim();
    if (updateData.country) updateData.country = updateData.country.trim();

    const listing = await Listing.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!listing) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "Listing not found" });
    }

    res.status(httpStatus.OK).json({
      message: "Listing update successfully ",
      updatedListing: listing,
    });
  } catch (e) {
    if (e.name === 'ValidationError') {
      const errors = Object.values(e.errors).map(err => err.message);
      return res.status(httpStatus.BAD_REQUEST).json({
        message: "Validation failed",
        errors: errors
      });
    }
    
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ 
      message: "Error updating listing", 
      error: e.message 
    });
  }
};

//to delete a listing
const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedListing = await Listing.findByIdAndDelete(id);

    if (!deleteListing) {
      res.status(httpStatus.NOT_FOUND).json({ message: "Listing not found " });
    }

    res.status(httpStatus.OK).json({
      message: "Lisitng deleted successfully",
      deletedListing: deletedListing,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "error deleting message", error: err.message });
  }
};

export { addListing, allListings, showListing, deleteListing, updateListing };
