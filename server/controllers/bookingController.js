import mongoose from "mongoose";
import Booking from "../models/Booking.js";

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch booking",
      error: error.message,
    });
  }
};

const createBooking = async (req, res) => {
  try {
    const {
      movieTitle,
      theatre,
      poster,
      showDate,
      showTime,
      seats,
      pricePerSeat,
      serviceFee = 0,
    } = req.body;

    if (
      !movieTitle ||
      !theatre ||
      !showDate ||
      !showTime ||
      !seats ||
      seats.length === 0 ||
      pricePerSeat === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required booking details",
      });
    }

    const subtotal = seats.length * Number(pricePerSeat);
    const total = subtotal + Number(serviceFee);

    const booking = await Booking.create({
      movieTitle,
      theatre,
      poster,
      showDate,
      showTime,
      seats,
      pricePerSeat,
      subtotal,
      serviceFee: Number(serviceFee),
      total,
      paymentStatus: "Pending",
      bookingStatus: "Reserved",
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    res.status(400).json({
      success: false,
      message: "Failed to create booking",
      error: error.message,
    });
  }
};

const confirmBooking = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.paymentStatus === "Paid") {
      return res.status(400).json({
        success: false,
        message: "Booking is already confirmed",
        booking,
      });
    }

    booking.paymentStatus = "Paid";
    booking.bookingStatus = "Confirmed";

    if (!booking.bookingReference) {
      booking.bookingReference =
        "CNV-" +
        Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking confirmed successfully",
      booking,
    });
  } catch (error) {
    console.error("Confirm booking error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to confirm booking",
      error: error.message,
    });
  }
};

export {
  getAllBookings,
  getBookingById,
  createBooking,
  confirmBooking,
};