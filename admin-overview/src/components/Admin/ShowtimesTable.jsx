import { showtimes } from "../../data/showtimes";

const ShowtimesTable = () => {
  return (
    <div className="mt-8">

      <div className="flex justify-between items-center mb-6">

        <input
          type="text"
          placeholder="Search Showtime..."
          className="bg-[#11121b] border border-gray-700 rounded-lg px-4 py-2 w-72 outline-none"
        />

        <button className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400">
          + Add Showtime
        </button>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-gray-700 text-left">

            <th className="py-4">Movie</th>

            <th>Theater</th>

            <th>Screen</th>

            <th>Date</th>

            <th>Time</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {showtimes.map((show) => (

            <tr
              key={show.id}
              className="border-b border-gray-800"
            >

              <td className="py-4">{show.movie}</td>

              <td>{show.theater}</td>

              <td>{show.screen}</td>

              <td>{show.date}</td>

              <td>{show.time}</td>

              <td>

                <button className="bg-blue-600 px-3 py-1 rounded mr-2">
                  Edit
                </button>

                <button className="bg-red-600 px-3 py-1 rounded">
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ShowtimesTable;