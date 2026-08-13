import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/bookings",
});

// Get user ID from localStorage (future Login module)
// Fallback ID is used for development/testing
const getUserId = () => {
  return (
    localStorage.getItem("userId") ||
    "688d7d6fbb14d8a8520d8d1a"
  );
};

// Fetch bookings of the current user
export const getMyBookings = () =>
  API.get("/my", {
    headers: {
      "x-user-id": getUserId(),
    },
  });

// Create a new booking
export const createBooking = (bookingData) =>
  API.post("/", bookingData, {
    headers: {
      "x-user-id": getUserId(),
    },
  });

// Cancel a booking
export const cancelBooking = (id) =>
  API.patch(`/${id}/cancel`, null, {
    headers: {
      "x-user-id": getUserId(),
    },
  });