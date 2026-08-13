import { useEffect, useState } from "react";
import "./MyBookings.css";
import toast from "react-hot-toast";

import Navbar from "../../components/Navbar/Navbar";
import BookingCard from "../../components/BookingCard/BookingCard";
import CancelDialog from "../../components/CancelDialog/CancelDialog";
import { getMyBookings, cancelBooking } from "../../services/bookingService";
function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  // Load bookings from MongoDB
  const loadBookings = async () => {
    try {
     const response = await getMyBookings();
      setBookings(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // Open cancel dialog
  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setShowDialog(true);
  };

  // Confirm cancellation
  const confirmCancel = async () => {
    try {
      await cancelBooking(selectedBooking._id);

      toast.success("Booking cancelled successfully!", {
        duration: 2500,
      });

      setShowDialog(false);
      setSelectedBooking(null);
      loadBookings(); // Refresh bookings from MongoDB
    } catch (error) {
      console.error(error);
      toast.error("Failed to cancel booking");
    }
  };

  // Search + Filter
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch = booking.movie
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (filter === "All") {
      return matchesSearch;
    }

    return matchesSearch && booking.status === filter;
  });

  return (
    <>
      <Navbar />

      <div className="bookings-page">
        <h1>My Bookings</h1>

        <input
          type="text"
          placeholder="Search movie..."
          className="search-box"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="filter-buttons">
          {["All", "Confirmed", "Cancelled"].map((item) => (
            <button
              key={item}
              className={filter === item ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredBookings.length === 0 ? (
          <div className="empty-bookings">
            <h2>No Bookings Found</h2>
            <p>You haven't booked any movies yet.</p>
          </div>
        ) : (
          <div className="booking-list">
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                onCancel={() => handleCancelClick(booking)}
              />
            ))}
          </div>
        )}
      </div>

      <CancelDialog
        open={showDialog}
        booking={selectedBooking}
        onClose={() => setShowDialog(false)}
        onConfirm={confirmCancel}
      />
    </>
  );
}

export default MyBookings;