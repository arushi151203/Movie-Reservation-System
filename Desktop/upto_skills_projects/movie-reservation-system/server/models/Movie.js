const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  poster: {
    type: String,
    default: "",
  },
  duration: {
    type: String,
    default: "",
  },
  language: {
    type: String,
    default: "English",
  },
});

module.exports = mongoose.model("Movie", movieSchema);