const dummyBookings = [
  {
    _id: "1",
    movie: {
      title: "Kalki 2898 AD",
      poster: "/placeholder.jpg",
      rating: 8.8,
      format: "3D"
    },
    theatre: "PVR Cinemas",
    showDate: "2026-08-05",
    showTime: "7:30 PM",
    seats: ["A1", "A2"],
    totalPrice: 500,
    bookingCode: "BK10001",
    status: "CONFIRMED"
  },
  {
    _id: "2",
    movie: {
      title: "Pushpa 2",
      poster: "/placeholder.jpg",
      rating: 8.4,
      format: "2D"
    },
    theatre: "INOX Hyderabad",
    showDate: "2026-08-08",
    showTime: "10:00 AM",
    seats: ["C4", "C5", "C6"],
    totalPrice: 750,
    bookingCode: "BK10002",
    status: "CONFIRMED"
  },
  {
    _id: "3",
    movie: {
      title: "Salaar",
      poster: "/placeholder.jpg",
      rating: 8.7,
      format: "IMAX"
    },
    theatre: "AMB Cinemas",
    showDate: "2026-08-10",
    showTime: "6:15 PM",
    seats: ["F7", "F8"],
    totalPrice: 900,
    bookingCode: "BK10003",
    status: "CANCELLED"
  }
];

export default dummyBookings;