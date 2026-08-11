import { X } from "lucide-react";

const AddMovieModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-[#11121b] w-[600px] rounded-xl p-6 border border-gray-700">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-white">
            Add New Movie
          </h2>

          <button onClick={onClose}>
            <X className="text-white hover:text-red-500" />
          </button>

        </div>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Movie Title"
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Genre"
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Language"
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Duration (e.g. 2h 30m)"
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Poster URL"
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none focus:border-yellow-500"
          />

          <input
            type="date"
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none focus:border-yellow-500"
          />

          <select
            className="w-full bg-[#090913] border border-gray-700 rounded-lg p-3 outline-none"
          >
            <option>Now Showing</option>
            <option>Upcoming</option>
          </select>

          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400"
            >
              Save Movie
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default AddMovieModal;