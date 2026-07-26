import mongoose from "mongoose";

const theatreSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Theatre name is required"],
      trim: true,
    },
    rows: {
      type: Number,
      required: [true, "Number of rows is required"],
      min: [1, "Rows must be at least 1"],
    },
    seatsPerRow: {
      type: Number,
      required: [true, "Seats per row is required"],
      min: [1, "Seats per row must be at least 1"],
    },
    capacity: {
      type: Number,
      default: function () {
        return this.rows * this.seatsPerRow;
      },
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save hook to calculate capacity automatically (Rows * SeatsPerRow)
theatreSchema.pre("save", function (next) {
  if (this.rows && this.seatsPerRow) {
    this.capacity = this.rows * this.seatsPerRow;
  }
  next();
});

const Theatre = mongoose.model("Theatre", theatreSchema);

export default Theatre;
