import { useState } from "react";
import "./MyBookings.css";
import toast from "react-hot-toast";

import Navbar from "../../components/Navbar/Navbar";
import BookingCard from "../../components/BookingCard/BookingCard";
import CancelDialog from "../../components/CancelDialog/CancelDialog";
import dummyBookings from "../../data/dummyBookings";

function MyBookings() {
  const [bookings, setBookings] = useState(dummyBookings);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
const [searchTerm, setSearchTerm] = useState("");  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setShowDialog(true);
  };

 const confirmCancel = () => {
  setBookings(
    bookings.map((booking) =>
      booking.id === selectedBooking.id
        ? { ...booking, status: "Cancelled" }
        : booking
    )
  );

  toast.success("Booking cancelled successfully!", {
    duration: 2500,
  });

  setShowDialog(false);
  setSelectedBooking(null);
};
const filteredBookings = bookings.filter((booking) =>
  booking.movie.toLowerCase().includes(searchTerm.toLowerCase())
);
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

       {filteredBookings.length === 0 ? (
  <div className="empty-bookings">
    <h2>No Bookings Found</h2>
    <p>You haven't booked any movies yet.</p>
  </div>
) : (
  <div className="booking-list">
{filteredBookings.map((booking) => (      <BookingCard
        key={booking.id}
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
