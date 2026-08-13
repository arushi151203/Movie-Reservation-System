const express = require("express");
const {
  getBookings,
  getMyBookings,
  createBooking,
  seedBookings,
  cancelBooking,
} = require("../controllers/bookingController");

const router = express.Router();

// Get all bookings (admin/testing)
router.get("/", getBookings);

// Get bookings of the current user
router.get("/my", getMyBookings);

// Seed sample bookings
router.get("/seed", seedBookings);

// Create a new booking
router.post("/", createBooking);

// Cancel a booking
router.patch("/:id/cancel", cancelBooking);

module.exports = router;