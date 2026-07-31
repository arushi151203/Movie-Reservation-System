import { useNavigate, useParams } from "react-router-dom";
import "./FilmDetailsPage.css";
import { useState } from "react";
import movies from "../data/movies";

export default function FilmDetailsPage() {
  const [selectedTime, setSelectedTime] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="movie-detail">
        <h2>Movie not found</h2>
        <p>We couldn't find that movie. It may have been removed.</p>
      </div>
    );
  }

  return (
    <div className="movie-detail">

      <div className="movie-top">

        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-poster"
        />

        <div className="movie-info">

          <h1>{movie.title}</h1>

          <div className="badges">
            <span>{movie.rating}</span>
            <span>{movie.genre}</span>
            <span>{movie.duration}</span>
          </div>

          <h3>Synopsis</h3>

          <p>{movie.synopsis}</p>

          <h3>Director</h3>

          <p>{movie.director}</p>

          <h3>Cast</h3>

          <p>{movie.cast.join(", ")}</p>

        </div>

      </div>

      <div className="showtimes">

        <h2>Available Showtimes</h2>

        {Object.entries(movie.showtimes).map(([day, times]) => (
          <div key={day}>

            <h3>{day}</h3>

            <div className="time-list">

              {times.map((time) => (
                <button
                  key={time}
                  className={selectedTime === time ? "selected-time" : ""}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}

            </div>

          </div>
        ))}
        <div className="booking-section">
          <button
            className="book-btn"
            disabled={!selectedTime}
            onClick={() => navigate(`/films/${movie.id}/seats`)}
          >
            Book Tickets
          </button>
        </div>

      </div>

    </div>
  );
}