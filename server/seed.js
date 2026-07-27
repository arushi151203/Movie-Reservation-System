import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Theatre from "./models/Theatre.js";
import Showtime from "./models/Showtime.js";

dotenv.config();

const sampleTheatres = [
  {
    name: "Auditorium 1 - IMAX",
    rows: 10,
    seatsPerRow: 15,
    capacity: 150,
    description: "Main IMAX laser screen with 12-channel Dolby Atmos sound system.",
  },
  {
    name: "Screen 2 - VIP Lounge",
    rows: 6,
    seatsPerRow: 8,
    capacity: 48,
    description: "Luxury plush recliner seats with in-seat dining service.",
  },
  {
    name: "Screen 3 - Dolby Cinema",
    rows: 8,
    seatsPerRow: 12,
    capacity: 96,
    description: "Dolby Vision dual 4K laser projection with dual subwoofer audio.",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("🧹 Clearing existing database collections...");
    await Theatre.deleteMany({});
    await Showtime.deleteMany({});

    console.log("🌱 Inserting sample theatres...");
    const createdTheatres = await Theatre.insertMany(sampleTheatres);

    const dummyMovieId = new mongoose.Types.ObjectId();
    const dummyMovieId2 = new mongoose.Types.ObjectId();

    console.log("🌱 Inserting sample showtimes...");
    await Showtime.insertMany([
      {
        movieId: dummyMovieId,
        movieTitle: "Dune: Part Two",
        theatreId: createdTheatres[0]._id,
        theatreName: createdTheatres[0].name,
        date: "2026-07-27",
        time: "14:30",
        price: 18.5,
        bookedSeats: 85,
        totalSeats: createdTheatres[0].capacity,
      },
      {
        movieId: dummyMovieId2,
        movieTitle: "Oppenheimer",
        theatreId: createdTheatres[0]._id,
        theatreName: createdTheatres[0].name,
        date: "2026-07-27",
        time: "18:45",
        price: 18.5,
        bookedSeats: 120,
        totalSeats: createdTheatres[0].capacity,
      },
      {
        movieId: dummyMovieId,
        movieTitle: "Interstellar",
        theatreId: createdTheatres[1]._id,
        theatreName: createdTheatres[1].name,
        date: "2026-07-28",
        time: "16:00",
        price: 24.0,
        bookedSeats: 36,
        totalSeats: createdTheatres[1].capacity,
      },
    ]);

    console.log("🎉 Database Seeded Successfully!");
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding Failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
