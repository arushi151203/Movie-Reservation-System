const Movie = require("../models/Movie");
const Booking = require("../models/Booking");
const mongoose = require("mongoose");
// GET all bookings
const getBookings = async (req, res) => {
  try {
const bookings = await Booking.find().populate(
  "movieId",
  "title poster duration language"
);   
 res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET bookings of the current user (simulated login)
// GET bookings of the current user (integration-ready)
const getMyBookings = async (req, res) => {
  try {
    const userId =
      req.headers["x-user-id"] || "688d7d6fbb14d8a8520d8d1a";

    const bookings = await Booking.find({ userId }).populate(
      "movieId",
      "title poster duration language"
    );

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
// Create a new booking (called by Seat Selection / Payment module)
const createBooking = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const booking = new Booking({
      ...req.body,
      userId,
      status: req.body.status || "Confirmed",
    });

    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Seed initial bookings
const seedBookings = async (req, res) => {
  try {
await Booking.deleteMany();
await Movie.deleteMany();

const sampleUserId = new mongoose.Types.ObjectId("688d7d6fbb14d8a8520d8d1a");

const movies = await Movie.insertMany([
  {
    title: "Neon Frontier",
    poster: "neon-frontier.jpg",
    duration: "2h 12m",
    language: "English",
  },
  {
    title: "Interstellar",
    poster: "interstellar.jpg",
    duration: "2h 49m",
    language: "English",
  },
  {
    title: "Inception",
    poster: "inception.jpg",
    duration: "2h 28m",
    language: "English",
  },
  {
    title: "Avatar",
    poster: "avatar.jpg",
    duration: "3h 12m",
    language: "English",
  },
]);
    const sampleBookings = [
      {
        
  userId: sampleUserId,
  movieId: movies[0]._id,
  movie: "Neon Frontier",
  theatre: "Grand Hall",
  date: "Mon, Jul 27",
  time: "2:30 PM",
  seats: ["G9", "G8"],
  bookingCode: "BKMHEW0X",
  amount: 67.2,
  status: "Confirmed",
  poster: "neon-frontier.jpg",
      },
   {
  userId: sampleUserId,
  movieId: movies[1]._id,
  movie: "Interstellar",
  theatre: "PVR Cinemas",
  date: "Tue, Jul 29",
  time: "7:00 PM",
  seats: ["D5", "D6"],
  bookingCode: "BKAB1234",
  amount: 34.5,
  status: "Confirmed",
  poster: "interstellar.jpg",
},
 {
  userId: sampleUserId,
  movieId: movies[2]._id,
  movie: "Inception",
  theatre: "INOX",
  date: "Fri, Aug 1",
  time: "9:00 PM",
  seats: ["F10"],
  bookingCode: "BKXY9087",
  amount: 18.9,
  status: "Confirmed",
  poster: "inception.jpg",
},
 {
  userId: sampleUserId,
  movieId: movies[3]._id,
  movie: "Avatar",
  theatre: "Cinepolis",
  date: "Sun, Aug 3",
  time: "6:30 PM",
  seats: ["A3", "A4"],
  bookingCode: "BKLM5555",
  amount: 40.0,
  status: "Cancelled",
  poster: "avatar.jpg",
},
    ];

    const inserted = await Booking.insertMany(sampleBookings);
    res.json(inserted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel booking (change status)
// Cancel booking (only if it belongs to the current user)
// Cancel booking (development mode)
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = "Cancelled";
    await booking.save();

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBookings,
  getMyBookings,
  createBooking,
  seedBookings,
  cancelBooking,
};