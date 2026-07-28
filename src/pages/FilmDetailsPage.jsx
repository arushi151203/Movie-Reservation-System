import { useNavigate } from "react-router-dom";
import "./FilmDetailsPage.css";
import { useState } from "react";

export default function FilmDetailsPage() {
  const [selectedTime, setSelectedTime] =
  useState("");
  const navigate = useNavigate();
  const movie = {
    title: "Neon Frontier",
    poster: "https://picsum.photos/350/500?random=10",
    rating: "PG-13",
    genre: "Sci-Fi",
    duration: "142 min",
    director: "Yuki Tanaka",
    cast: [
      "Emma Stone",
      "Ryan Gosling",
      "Zendaya",
      "Chris Evans",
    ],
    synopsis:
      "In a futuristic world where technology controls every aspect of life, a young explorer uncovers a secret that could change humanity forever.",
    showtimes: {
      Today: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"],
      Tomorrow: ["11:00 AM", "2:30 PM", "6:00 PM"],
    },
  };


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
    onClick={() =>
  navigate("/films/1/seats")
}
  >
    Book Tickets
  </button>
</div>

      </div>

    </div>
  );
}