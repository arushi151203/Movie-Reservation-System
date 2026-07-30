import { useEffect, useMemo, useState } from "react";
import { Toaster, toast } from "react-hot-toast";

import BookingCard from "../../components/BookingCard/BookingCard";
import CancelDialog from "../../components/CancelDialog/CancelDialog";
import dummyBookings from "../../../../client/src/data/dummyBookings";
import {
  getMyBookings,
  cancelBooking,
} from "../../../../client/src/services/bookingService";

import "./MyBookings.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("ALL");

  const loadBookings = async () => {
  setLoading(true);

  setTimeout(() => {
    setBookings(dummyBookings);
    setLoading(false);
  }, 500);
};

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = (booking) => {
    setSelectedBooking(booking);
    setOpenDialog(true);
  };

  const confirmCancel = () => {
  const updatedBookings = bookings.map((booking) =>
    booking._id === selectedBooking._id
      ? { ...booking, status: "CANCELLED" }
      : booking
  );

  setBookings(updatedBookings);

  toast.success("Booking cancelled successfully");

  setOpenDialog(false);
  setSelectedBooking(null);
};

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const movieName =
        booking.movie?.title?.toLowerCase() || "";

      const matchesSearch = movieName.includes(
        searchTerm.toLowerCase()
      );

      const matchesStatus =
        filter === "ALL" ||
        booking.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchTerm, filter]);

  return (
    <div className="bookings-page">

      <Toaster position="top-right" />

      <h1>My Bookings</h1>

      <div className="booking-toolbar">

        <input
          type="text"
          placeholder="Search movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="filter-buttons">

          <button
            className={filter === "ALL" ? "active" : ""}
            onClick={() => setFilter("ALL")}
          >
            All
          </button>

          <button
            className={filter === "CONFIRMED" ? "active" : ""}
            onClick={() => setFilter("CONFIRMED")}
          >
            Confirmed
          </button>

          <button
            className={filter === "CANCELLED" ? "active" : ""}
            onClick={() => setFilter("CANCELLED")}
          >
            Cancelled
          </button>

        </div>

      </div>

      {loading ? (
        <div className="loading">
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
        </div>
      ) : filteredBookings.length > 0 ? (
        <div className="booking-list">
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking._id}
              booking={booking}
              onCancel={() => handleCancel(booking)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-bookings">
          <img
            src="/empty-booking.png"
            alt="No bookings"
          />

          <h2>No Bookings Found</h2>

          <p>
            Book your favourite movies and they'll
            appear here.
          </p>
        </div>
      )}

      <CancelDialog
        isOpen={openDialog}
        booking={selectedBooking}
        onClose={() => {
          setOpenDialog(false);
          setSelectedBooking(null);
        }}
        onConfirm={confirmCancel}
      />

    </div>
  );
}