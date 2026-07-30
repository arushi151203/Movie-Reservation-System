import "./FilmsPage.css";

const movies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    genre: "Action • Adventure",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "Sci-Fi",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 3,
    title: "Joker",
    genre: "Drama • Thriller",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  },
  {
    id: 4,
    title: "Spider-Man: No Way Home",
    genre: "Action",
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
  },
  {
    id: 5,
    title: "Oppenheimer",
    genre: "Biography",
    image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
  },
  {
    id: 6,
    title: "The Batman",
    genre: "Action • Crime",
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  },
];

export default function FilmsPage() {
  return (
    <div className="films-page">
      <h2>Now Showing</h2>
      <h1>This Week's Films</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img src={movie.image} alt={movie.title} />

            <div className="movie-content">
              <h2>{movie.title}</h2>

              <p>{movie.genre}</p>

              <button>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}