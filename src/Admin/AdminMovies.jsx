import { useState } from "react";
import "./AdminMovies.css";
import { useNavigate } from "react-router-dom";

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
  const [movies, setMovies]=
  useState(initialMovies);
  const [editingMovie, setEditingMovie] =
  useState(null);
  const [newTitle, setNewTitle] = 
  useState("");
  const [showAddMovie, setShowAddMovie] = useState(false);
const [movieTitle, setMovieTitle] = useState("");
const [movieGenre, setMovieGenre] = useState("");
const [movieDuration, setMovieDuration] = useState("");
const [search, setSearch] = 
useState("");
const [showModal,setShowModal] =
useState(false);
const navigate = useNavigate();
  return (
    <div className="admin-page">

      <div className="page-header">
        <div>
          <h1>Movie Management</h1>
          <p>Manage all films available in CineVault.</p>
        </div>

        <button
  className="add-btn"
  onClick={() => setShowModal(true)}
>
  + Add Film
</button>
      </div>

      <div className="search-section">
        <input
  type="text"
  placeholder="Search movies..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
      </div>

      <div className="table-card">

        <table className="movie-table">

          <thead>

            <tr>
              <th>Poster</th>
              <th>Title</th>
              <th>Genre</th>
              <th>Duration</th>
              <th>Rating</th>
              <th>Shows</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {movies
  .filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((movie) => (

              <tr key={movie.id}>

                <td>
                  <img
  src={movie.poster}
  alt={movie.title}
  className="poster"
  onClick={() => navigate(`/films/${movie.id}`)}
  style={{ cursor: "pointer" }}
/>
                </td>

                <td>{movie.title}</td>

                <td>{movie.genre}</td>

                <td>{movie.duration}</td>

                <td>
                  <span className="rating">
                    {movie.rating}
                  </span>
                </td>

                <td>{movie.shows}</td>

                <td>

                <button
  className="edit-btn"
  onClick={() => {
    setEditingMovie(movie);
    setNewTitle(movie.title);
  }}
>
  Edit
</button>

                  <button
  className="delete-btn"
  onClick={() => {
    const confirmDelete = window.confirm(
      `Delete "${movie.title}"?`
    );

    if (confirmDelete) {
      setMovies(movies.filter((m) => m.id !== movie.id));
    }
  }}
>
  Delete
</button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>
        {editingMovie && (
  <div className="edit-box">
    <h3>Edit Movie</h3>

    <input
      type="text"
      value={newTitle}
      onChange={(e) => setNewTitle(e.target.value)}
    />

    <button
      onClick={() => {
        setMovies(
          movies.map((m) =>
            m.id === editingMovie.id
              ? { ...m, title: newTitle }
              : m
          )
        );

        setEditingMovie(null);
      }}
    >
      Save
    </button>

    <button onClick={() => setEditingMovie(null)}>
      Cancel
    </button>
  </div>
)}
{showAddMovie && (
  <div className="edit-box">
    <h3>Add New Movie</h3>

    <input
      type="text"
      placeholder="Movie Title"
      value={movieTitle}
      onChange={(e) => setMovieTitle(e.target.value)}
    />

    <input
      type="text"
      placeholder="Genre"
      value={movieGenre}
      onChange={(e) => setMovieGenre(e.target.value)}
    />

    <input
      type="text"
      placeholder="Duration"
      value={movieDuration}
      onChange={(e) => setMovieDuration(e.target.value)}
    />

    <button
      onClick={() => {
        const newMovie = {
          id: Date.now(),
          title: movieTitle,
          genre: movieGenre,
          duration: movieDuration,
          rating: "UA",
          shows: 0,
          poster: "https://picsum.photos/80/110",
        };

        setMovies([...movies, newMovie]);

        setMovieTitle("");
        setMovieGenre("");
        setMovieDuration("");

        setShowAddMovie(false);
      }}
    >
      Save
    </button>

    <button onClick={() => setShowAddMovie(false)}>
      Cancel
    </button>
  </div>
)}

      </div>
      {showModal && (
  <div className="modal-overlay">
    <div className="movie-modal">

      <div className="modal-header">
        <h2>Add New Film</h2>
        <button
          className="close-btn"
          onClick={() => setShowModal(false)}
        >
          ✕
        </button>
      </div>

      <div className="form-group">
        <label>Movie Title</label>
        <input
          type="text"
          placeholder="Enter movie title"
          value={movieTitle}
          onChange={(e) => setMovieTitle(e.target.value)}
        />
      </div>

      <div className="form-row">

        <div className="form-group">
          <label>Genre</label>
          <select
            value={movieGenre}
            onChange={(e) => setMovieGenre(e.target.value)}
          >
            <option value="">Select Genre</option>
            <option>Sci-Fi</option>
            <option>Action</option>
            <option>Drama</option>
            <option>Comedy</option>
            <option>Thriller</option>
          </select>
        </div>

        <div className="form-group">
          <label>Rating</label>
          <select>
            <option>PG</option>
            <option>PG-13</option>
            <option>R</option>
            <option>UA</option>
          </select>
        </div>

      </div>

      <div className="form-row">

        <div className="form-group">
          <label>Duration</label>
          <input
            type="text"
            placeholder="120 min"
            value={movieDuration}
            onChange={(e) => setMovieDuration(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Shows</label>
          <input
            type="number"
            placeholder="8"
          />
        </div>

      </div>

      <div className="form-group">
        <label>Poster URL</label>
        <input
          type="text"
          placeholder="https://..."
        />
      </div>

      <div className="modal-buttons">

        <button
          className="cancel-btn"
          onClick={() => setShowModal(false)}
        >
          Cancel
        </button>

        <button
          className="save-btn"
          onClick={() => {
            const newMovie = {
              id: Date.now(),
              title: movieTitle,
              genre: movieGenre,
              duration: movieDuration,
              rating: "PG",
              shows: 8,
              poster: "https://picsum.photos/80/110?random=" + Date.now(),
            };

            setMovies([...movies, newMovie]);

            setMovieTitle("");
            setMovieGenre("");
            setMovieDuration("");

            setShowModal(false);
          }}
        >
          Save Film
        </button>

      </div>

    </div>
  </div>
)}

    </div>
  );
}