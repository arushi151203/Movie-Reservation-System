import express from "express";
import {
  getShowtimes,
  getShowtimeById,
  createShowtime,
  updateShowtime,
  deleteShowtime,
} from "../controllers/showtimeController.js";

const router = express.Router();

router.route("/").get(getShowtimes).post(createShowtime);
router.route("/:id").get(getShowtimeById).put(updateShowtime).delete(deleteShowtime);

export default router;
