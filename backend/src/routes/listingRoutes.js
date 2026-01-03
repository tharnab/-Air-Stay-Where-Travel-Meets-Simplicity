import { Router } from "express";
import {
  addListing,
  allListings,
  deleteListing,
  showListing,
  updateListing,
} from "../controllers/listingController.js";

const router = Router();

router.route("/add_new_listing").post(addListing);
router.route("/").get(allListings);
router
  .route("/:id")
  .get(showListing)
  .patch(updateListing)
  .delete(deleteListing);

export default router;
