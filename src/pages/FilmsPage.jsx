import { useNavigate } from "react-router-dom";
import movies from "../data/movies";
import "./FilmsPage.css";

export default function FilmsPage() {
  const navigate = useNavigate();

  return (
    <div className="films-page">
      <h2>Now Showing</h2>
      <h1>This Week's Films</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => navigate(`/films/${movie.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img src={movie.poster} alt={movie.title} />

            <div className="movie-content">
              <h2>{movie.title}</h2>

              <p>{movie.genre}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/films/${movie.id}`);
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}