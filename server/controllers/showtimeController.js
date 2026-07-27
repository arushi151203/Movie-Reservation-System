import Showtime from "../models/Showtime.js";
import Theatre from "../models/Theatre.js";

// @desc    Get all showtimes
// @route   GET /api/showtimes
// @access  Public / Admin
export const getShowtimes = async (req, res) => {
  try {
    const { theatreId, movieId, date } = req.query;
    const filter = {};

    if (theatreId && theatreId !== "all") filter.theatreId = theatreId;
    if (movieId && movieId !== "all") filter.movieId = movieId;
    if (date) filter.date = date;

    const showtimes = await Showtime.find(filter).sort({ date: 1, time: 1 });
    res.status(200).json({ success: true, count: showtimes.length, data: showtimes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single showtime
// @route   GET /api/showtimes/:id
// @access  Public / Admin
export const getShowtimeById = async (req, res) => {
  try {
    const showtime = await Showtime.findById(req.params.id);
    if (!showtime) {
      return res.status(404).json({ success: false, message: "Showtime not found" });
    }
    res.status(200).json({ success: true, data: showtime });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create showtime
// @route   POST /api/showtimes
// @access  Admin
export const createShowtime = async (req, res) => {
  try {
    const { movieId, movieTitle, theatreId, theatreName, date, time, price } = req.body;

    const theatre = await Theatre.findById(theatreId);
    const totalSeats = theatre ? theatre.capacity : 100;

    const showtime = await Showtime.create({
      movieId,
      movieTitle,
      theatreId,
      theatreName: theatre ? theatre.name : theatreName,
      date,
      time,
      price: Number(price),
      totalSeats,
      bookedSeats: 0,
    });

    res.status(201).json({ success: true, data: showtime });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update showtime
// @route   PUT /api/showtimes/:id
// @access  Admin
export const updateShowtime = async (req, res) => {
  try {
    const { movieId, movieTitle, theatreId, date, time, price } = req.body;

    let updateData = { movieId, movieTitle, theatreId, date, time, price: Number(price) };

    if (theatreId) {
      const theatre = await Theatre.findById(theatreId);
      if (theatre) {
        updateData.theatreName = theatre.name;
        updateData.totalSeats = theatre.capacity;
      }
    }

    const showtime = await Showtime.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!showtime) {
      return res.status(404).json({ success: false, message: "Showtime not found" });
    }

    res.status(200).json({ success: true, data: showtime });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete showtime
// @route   DELETE /api/showtimes/:id
// @access  Admin
export const deleteShowtime = async (req, res) => {
  try {
    const showtime = await Showtime.findByIdAndDelete(req.params.id);
    if (!showtime) {
      return res.status(404).json({ success: false, message: "Showtime not found" });
    }

    res.status(200).json({ success: true, message: "Showtime deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
