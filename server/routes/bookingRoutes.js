import express from "express";
import {
  getMyBookings,
  cancelBooking,
} from "../controllers/bookingController.js";

import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/my-bookings", auth, getMyBookings);

router.put("/cancel/:id", auth, cancelBooking);

export default router;