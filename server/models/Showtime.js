import mongoose from "mongoose";

const showtimeSchema = new mongoose.Schema(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: [true, "Movie is required"],
    },
    movieTitle: {
      type: String,
      required: true,
    },
    theatreId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Theatre",
      required: [true, "Theatre is required"],
    },
    theatreName: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: [true, "Date is required"],
    },
    time: {
      type: String,
      required: [true, "Time is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be positive"],
    },
    bookedSeats: {
      type: Number,
      default: 0,
    },
    totalSeats: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for occupancy calculation
showtimeSchema.virtual("occupancy").get(function () {
  if (!this.totalSeats) return 0;
  return Math.min(100, Math.round((this.bookedSeats / this.totalSeats) * 100));
});

showtimeSchema.set("toJSON", { virtuals: true });
showtimeSchema.set("toObject", { virtuals: true });

const Showtime = mongoose.model("Showtime", showtimeSchema);

export default Showtime;
