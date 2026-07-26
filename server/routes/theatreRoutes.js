import express from "express";
import {
  getTheatres,
  getTheatreById,
  createTheatre,
  updateTheatre,
  deleteTheatre,
} from "../controllers/theatreController.js";

const router = express.Router();

router.route("/").get(getTheatres).post(createTheatre);
router.route("/:id").get(getTheatreById).put(updateTheatre).delete(deleteTheatre);

export default router;
