import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";

const initialMovies = [
  {
    id: 1,
    title: "Neon Frontier",
    genre: "Sci-Fi",
    duration: "142 min",
    rating: "PG-13",
    shows: 8,
    poster: "https://picsum.photos/80/110?random=1",
  },
  {
    id: 2,
    title: "The Venetian Heist",
    genre: "Thriller",
    duration: "110 min",
    rating: "R",
    shows: 5,
    poster: "https://picsum.photos/80/110?random=2",
  },
  {
    id: 3,
    title: "Echoes of Tomorrow",
    genre: "Drama",
    duration: "128 min",
    rating: "UA",
    shows: 6,
    poster: "https://picsum.photos/80/110?random=3",
  },
];

export default function AdminMovies() {
  const [movies, setMovies] = useState(initialMovies);
  const [editingMovie, setEditingMovie] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editGenre, setEditGenre] = useState("");
  const [editDuration, setEditDuration] = useState("");
  const [editRating, setEditRating] = useState("PG");
  const [deletingMovie, setDeletingMovie] = useState(null);

  const [movieTitle, setMovieTitle] = useState("");
  const [movieGenre, setMovieGenre] = useState("");
  const [movieDuration, setMovieDuration] = useState("");
  const [movieRating, setMovieRating] = useState("PG");

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  // Summary metrics
  const totalFilms = movies.length;
  const totalShows = movies.reduce((acc, m) => acc + (Number(m.shows) || 0), 0);
  const totalGenres = new Set(movies.map((m) => m.genre).filter(Boolean)).size;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-cine-text sm:text-3xl">
            Movie Management
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-cine-muted">
            Manage all films available in CineVault.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cine-gold px-4 py-2.5 text-sm font-semibold text-cine-bg transition-colors hover:bg-cine-goldhover shadow-lg shadow-cine-gold/10"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Film
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Total Films
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cine-gold/10 text-cine-gold">
              🎞️
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-cine-text">{totalFilms}</p>
        </div>

        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Total Showtimes
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cine-gold/10 text-cine-gold">
              🎬
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-cine-gold">{totalShows}</p>
        </div>

        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Genres Available
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              🎭
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-emerald-400">{totalGenres}</p>
        </div>
      </div>

      {/* Search & Controls */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-cine-border bg-cine-panel p-4">
        <div className="relative flex-1 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg
              className="h-4 w-4 text-cine-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-cine-border bg-cine-bg pl-9 pr-4 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
          />
        </div>
        <div className="text-xs text-cine-muted whitespace-nowrap">
          Showing <span className="font-semibold text-cine-text">{filteredMovies.length}</span> of{" "}
          <span className="font-semibold text-cine-text">{movies.length}</span> movies
        </div>
      </div>

      {/* Movie Table */}
      {filteredMovies.length === 0 ? (
        <div className="rounded-xl border border-dashed border-cine-border bg-cine-panel/50 p-12 text-center">
          <svg
            className="mx-auto mb-3 h-10 w-10 text-cine-muted/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4M3 4h18v16H3V4z"
            />
          </svg>
          <p className="text-base font-medium text-cine-text">No movies found</p>
          <p className="mt-1 text-sm text-cine-muted">
            Try adjusting your search or click "Add Film" to create a new one.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-cine-border bg-cine-panel shadow-lg">
          <table className="w-full text-left text-sm text-cine-text">
            <thead className="border-b border-cine-border bg-cine-bg/60 text-xs uppercase tracking-wider text-cine-muted">
              <tr>
                <th scope="col" className="px-6 py-4">Poster</th>
                <th scope="col" className="px-6 py-4">Title</th>
                <th scope="col" className="px-6 py-4">Genre</th>
                <th scope="col" className="px-6 py-4">Duration</th>
                <th scope="col" className="px-6 py-4">Rating</th>
                <th scope="col" className="px-6 py-4 text-center">Shows</th>
                <th scope="col" className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cine-border/50 font-body">
              {filteredMovies.map((movie) => (
                <tr key={movie.id} className="transition-colors hover:bg-cine-border/20">
                  <td className="px-6 py-4">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      onClick={() => navigate(`/films/${movie.id}`)}
                      className="h-[90px] w-[60px] cursor-pointer rounded-lg object-cover"
                    />
                  </td>

                  <td className="px-6 py-4 font-medium text-cine-text">{movie.title}</td>

                  <td className="px-6 py-4 text-cine-muted">{movie.genre}</td>

                  <td className="px-6 py-4 whitespace-nowrap text-cine-muted">{movie.duration}</td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                      {movie.rating}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border ${
                        movie.shows > 0
                          ? "border-cine-gold/30 bg-cine-gold/10 text-cine-gold"
                          : "border-cine-border bg-cine-bg text-cine-muted"
                      }`}
                    >
                      {movie.shows} {movie.shows === 1 ? "Show" : "Shows"}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingMovie(movie);
                          setEditTitle(movie.title);
                          setEditGenre(movie.genre);
                          setEditDuration(movie.duration);
                          setEditRating(movie.rating);
                        }}
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg border border-cine-gold/30 bg-cine-gold/10 px-3 py-1.5 text-xs font-medium text-cine-gold transition-colors hover:bg-cine-gold hover:text-cine-bg"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                        Edit
                      </button>
                      <button
                        onClick={() => setDeletingMovie(movie)}
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500 hover:text-white"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Film Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add New Film">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">Movie Title</label>
            <input
              type="text"
              placeholder="Enter movie title"
              value={movieTitle}
              onChange={(e) => setMovieTitle(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-cine-muted">Genre</label>
              <select
                value={movieGenre}
                onChange={(e) => setMovieGenre(e.target.value)}
                className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
              >
                <option value="">Select Genre</option>
                <option>Sci-Fi</option>
                <option>Action</option>
                <option>Drama</option>
                <option>Comedy</option>
                <option>Thriller</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-cine-muted">Rating</label>
              <select
                value={movieRating}
                onChange={(e) => setMovieRating(e.target.value)}
                className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
              >
                <option>PG</option>
                <option>PG-13</option>
                <option>R</option>
                <option>UA</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-cine-muted">Duration</label>
              <input
                type="text"
                placeholder="120 min"
                value={movieDuration}
                onChange={(e) => setMovieDuration(e.target.value)}
                className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-cine-muted">Shows</label>
              <input
                type="number"
                placeholder="8"
                className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">Poster URL</label>
            <input
              type="text"
              placeholder="https://..."
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
            />
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-cine-border pt-4">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="rounded-lg border border-cine-border px-4 py-2 text-sm font-medium text-cine-muted hover:bg-cine-border/40 hover:text-cine-text"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                const newMovie = {
                  id: Date.now(),
                  title: movieTitle,
                  genre: movieGenre,
                  duration: movieDuration,
                  rating: movieRating,
                  shows: 0,
                  poster: "https://picsum.photos/80/110?random=" + Date.now(),
                };

                setMovies([...movies, newMovie]);

                setMovieTitle("");
                setMovieGenre("");
                setMovieDuration("");
                setMovieRating("PG");

                setShowModal(false);
              }}
              className="rounded-lg bg-cine-gold px-4 py-2 text-sm font-semibold text-cine-bg transition-colors hover:bg-cine-goldhover"
            >
              Save Film
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Film Modal */}
      <Modal isOpen={!!editingMovie} onClose={() => setEditingMovie(null)} title="Edit Movie">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">Movie Title</label>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-cine-muted">Genre</label>
              <input
                type="text"
                value={editGenre}
                onChange={(e) => setEditGenre(e.target.value)}
                className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-cine-muted">Duration</label>
              <input
                type="text"
                value={editDuration}
                onChange={(e) => setEditDuration(e.target.value)}
                className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">Rating</label>
            <select
              value={editRating}
              onChange={(e) => setEditRating(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            >
              <option>PG</option>
              <option>PG-13</option>
              <option>R</option>
              <option>UA</option>
            </select>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-cine-border pt-4">
            <button
              type="button"
              onClick={() => setEditingMovie(null)}
              className="rounded-lg border border-cine-border px-4 py-2 text-sm font-medium text-cine-muted hover:bg-cine-border/40 hover:text-cine-text"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setMovies(
                  movies.map((m) =>
                    m.id === editingMovie.id
                      ? { ...m, title: editTitle, genre: editGenre, duration: editDuration, rating: editRating }
                      : m
                  )
                );
                setEditingMovie(null);
              }}
              className="rounded-lg bg-cine-gold px-4 py-2 text-sm font-semibold text-cine-bg transition-colors hover:bg-cine-goldhover"
            >
              Save Changes
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={!!deletingMovie} onClose={() => setDeletingMovie(null)} title="Delete Film Confirmation">
        <div className="space-y-4">
          <p className="text-sm text-cine-muted">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-cine-text">"{deletingMovie?.title}"</span>? This will
            also remove any showtimes associated with this film.
          </p>
          {deletingMovie?.shows > 0 && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
              ⚠️ Warning: This film has {deletingMovie.shows} active showtimes.
            </div>
          )}
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-cine-border pt-4">
            <button
              type="button"
              onClick={() => setDeletingMovie(null)}
              className="rounded-lg border border-cine-border px-4 py-2 text-sm font-medium text-cine-muted hover:bg-cine-border/40 hover:text-cine-text"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (deletingMovie) {
                  setMovies(movies.filter((m) => m.id !== deletingMovie.id));
                  setDeletingMovie(null);
                }
              }}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
              Delete Film
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}