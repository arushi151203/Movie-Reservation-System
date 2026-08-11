import { theaters } from "../../data/theaters";

const TheatersTable = () => {
  return (
    <div className="mt-8">

      <div className="flex justify-between items-center mb-6">

        <input
          type="text"
          placeholder="Search Theater..."
          className="bg-[#11121b] border border-gray-700 rounded-lg px-4 py-2 w-72 outline-none"
        />

        <button className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400">
          + Add Theater
        </button>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-gray-700 text-left">

            <th className="py-4">Theater</th>

            <th>City</th>

            <th>Screens</th>

            <th>Status</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {theaters.map((theater) => (

            <tr
              key={theater.id}
              className="border-b border-gray-800"
            >

              <td className="py-4">{theater.name}</td>

              <td>{theater.city}</td>

              <td>{theater.screens}</td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    theater.status === "Active"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {theater.status}
                </span>

              </td>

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

export default TheatersTable;