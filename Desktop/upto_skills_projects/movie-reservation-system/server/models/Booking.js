const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  // User who owns this booking
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
},

movieId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Movie",
  required: true,
},

  movie: {
    type: String,
    required: true,
  },

  theatre: {
    type: String,
    required: true,
  },

  date: {
    type: String,
    required: true,
  },

  time: {
    type: String,
    required: true,
  },

  seats: {
    type: [String],
    required: true,
  },

  bookingCode: {
    type: String,
    required: true,
  },

  amount: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    enum: ["Confirmed", "Cancelled"],
    default: "Confirmed",
  },

  poster: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Booking", bookingSchema);