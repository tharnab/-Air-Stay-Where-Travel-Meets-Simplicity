import { Router } from "express";
import {
  postReview,
  destroyReview,
  readReview,
  updateReview,
} from "../controllers/reviewController.js";

const router = Router({ mergeParams: true });

router.route("/").get(readReview).post(postReview);
router.route("/:reviewId").delete(destroyReview).patch(updateReview);

export default router;
