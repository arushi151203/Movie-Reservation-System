import { useState } from "react";
import { Search } from "lucide-react";
import { bookings } from "../../data/bookings";

const BookingTable = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.id.toLowerCase().includes(search.toLowerCase()) ||
      booking.movie.toLowerCase().includes(search.toLowerCase()) ||
      booking.customer.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || booking.status === status;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-600";
      case "Pending":
        return "bg-yellow-500 text-black";
      case "Cancelled":
        return "bg-red-600";
      default:
        return "bg-gray-600";
    }
  };

  return (
    <div className="mt-8 bg-[#11121b] rounded-xl border border-gray-800 p-6">

      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">

        <div className="relative w-80">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search booking..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#090913] border border-gray-700 rounded-lg pl-10 pr-4 py-2 outline-none"
          />

        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="bg-[#090913] border border-gray-700 rounded-lg px-4 py-2"
        >
          <option>All</option>
          <option>Confirmed</option>
          <option>Pending</option>
          <option>Cancelled</option>
        </select>

      </div>

      <p className="text-gray-400 mb-4">
        Showing <span className="text-yellow-500 font-bold">{filteredBookings.length}</span> Bookings
      </p>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-gray-700 text-left">

              <th className="py-4">Reference</th>
              <th>Movie</th>
              <th>Customer</th>
              <th>Seats</th>
              <th>Total</th>
              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {filteredBookings.map((booking) => (

              <tr
                key={booking.id}
                className="border-b border-gray-800 hover:bg-[#1b1d29]"
              >

                <td className="py-4">{booking.id}</td>
                <td>{booking.movie}</td>
                <td>{booking.customer}</td>
                <td>{booking.seats}</td>
                <td>{booking.total}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default BookingTable;