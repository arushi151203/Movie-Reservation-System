import Theatre from "../models/Theatre.js";
import Showtime from "../models/Showtime.js";

// @desc    Get all theatres
// @route   GET /api/theatres
// @access  Public / Admin
export const getTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find({}).sort({ createdAt: -1 });
    
    // Attach active shows count for each theatre
    const theatresWithActiveShows = await Promise.all(
      theatres.map(async (t) => {
        const activeShows = await Showtime.countDocuments({ theatreId: t._id });
        return {
          ...t.toObject(),
          activeShows,
        };
      })
    );

    res.status(200).json({ success: true, count: theatresWithActiveShows.length, data: theatresWithActiveShows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single theatre by ID
// @route   GET /api/theatres/:id
// @access  Public / Admin
export const getTheatreById = async (req, res) => {
  try {
    const theatre = await Theatre.findById(req.params.id);
    if (!theatre) {
      return res.status(404).json({ success: false, message: "Theatre not found" });
    }
    res.status(200).json({ success: true, data: theatre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new theatre
// @route   POST /api/theatres
// @access  Admin
export const createTheatre = async (req, res) => {
  try {
    const { name, rows, seatsPerRow, description } = req.body;
    const capacity = Number(rows) * Number(seatsPerRow);

    const theatre = await Theatre.create({
      name,
      rows: Number(rows),
      seatsPerRow: Number(seatsPerRow),
      capacity,
      description,
    });

    res.status(201).json({ success: true, data: theatre });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update existing theatre
// @route   PUT /api/theatres/:id
// @access  Admin
export const updateTheatre = async (req, res) => {
  try {
    const { name, rows, seatsPerRow, description } = req.body;
    const capacity = Number(rows) * Number(seatsPerRow);

    const theatre = await Theatre.findByIdAndUpdate(
      req.params.id,
      { name, rows: Number(rows), seatsPerRow: Number(seatsPerRow), capacity, description },
      { new: true, runValidators: true }
    );

    if (!theatre) {
      return res.status(404).json({ success: false, message: "Theatre not found" });
    }

    // Also update associated showtimes totalSeats & theatreName
    await Showtime.updateMany(
      { theatreId: theatre._id },
      { theatreName: name, totalSeats: capacity }
    );

    res.status(200).json({ success: true, data: theatre });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete theatre
// @route   DELETE /api/theatres/:id
// @access  Admin
export const deleteTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);
    if (!theatre) {
      return res.status(404).json({ success: false, message: "Theatre not found" });
    }

    // Cascade delete associated showtimes
    await Showtime.deleteMany({ theatreId: req.params.id });

    res.status(200).json({ success: true, message: "Theatre deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
