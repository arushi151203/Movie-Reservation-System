import express from "express";
import Booking from "../models/Booking.js";

import {
  getAllBookings,
  getBookingById,
  createBooking,
  confirmBooking,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/", getAllBookings);

router.get("/seed", async (req, res) => {
  const booking = await Booking.create({
    movieTitle: "Avengers: Endgame",
    theatre: "CineVault IMAX",
    poster: "/posters/endgame.jpg",
    showDate: "30 Jul 2026",
    showTime: "7:30 PM",
    seats: ["D5", "D6", "C7"],
    pricePerSeat: 5.2,
    subtotal: 15.6,
    serviceFee: 1.2,
    total: 16.8,
    paymentStatus: "Pending",
    bookingStatus: "Reserved",
  });

  res.json(booking);
});

router.get("/:id", getBookingById);

router.post("/", createBooking);

router.put("/:id/confirm", confirmBooking);

export default router;