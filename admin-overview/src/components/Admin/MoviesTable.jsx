import { useState } from "react";
import { Pencil, Trash2, Search } from "lucide-react";
import { movies } from "../../data/movies";
import AddMovieModal from "./AddMovieModal";

const MoviesTable = () => {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="mt-8 bg-[#11121b] rounded-xl border border-gray-800 p-6">

        <div className="flex justify-between items-center mb-6">

          <div className="relative w-80">

            <Search
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search movie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#090913] border border-gray-700 rounded-lg pl-10 pr-4 py-2 outline-none"
            />

          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400"
          >
            + Add Movie
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-gray-700 text-left">

                <th className="py-4">Poster</th>
                <th>Movie</th>
                <th>Genre</th>
                <th>Duration</th>
                <th>Language</th>
                <th>Status</th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredMovies.map((movie) => (

                <tr
                  key={movie.id}
                  className="border-b border-gray-800 hover:bg-[#1b1d29]"
                >

                  <td className="py-4">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-14 h-20 rounded-lg object-cover"
                    />
                  </td>

                  <td>{movie.title}</td>
                  <td>{movie.genre}</td>
                  <td>{movie.duration}</td>
                  <td>{movie.language}</td>

                  <td>

                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        movie.status === "Now Showing"
                          ? "bg-green-600"
                          : "bg-blue-600"
                      }`}
                    >
                      {movie.status}
                    </span>

                  </td>

                  <td>

                    <div className="flex gap-3">

                      <button className="text-blue-400">
                        <Pencil size={18} />
                      </button>

                      <button className="text-red-400">
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <AddMovieModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default MoviesTable;