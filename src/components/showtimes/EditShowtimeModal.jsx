import { useState, useEffect } from "react";
import Modal from "../Modal";
import { dataService } from "../../services/dataService";

export default function EditShowtimeModal({ isOpen, onClose, showtime, onUpdate }) {
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);

  const [movieId, setMovieId] = useState("");
  const [theatreId, setTheatreId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState(15.0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      const mList = dataService.getMovies();
      const tList = dataService.getTheatres();
      setMovies(mList);
      setTheatres(tList);

      if (showtime) {
        setMovieId(showtime.movieId || (mList[0] ? mList[0].id : ""));
        setTheatreId(showtime.theatreId || (tList[0] ? tList[0].id : ""));
        setDate(showtime.date || "");
        setTime(showtime.time || "");
        setPrice(showtime.price || 15.0);
      }
      setError("");
    }
  }, [isOpen, showtime]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!movieId) {
      setError("Please select a movie.");
      return;
    }
    if (!theatreId) {
      setError("Please select a theatre.");
      return;
    }
    if (!date) {
      setError("Please select a date.");
      return;
    }
    if (!time) {
      setError("Please select a time.");
      return;
    }
    if (Number(price) <= 0) {
      setError("Ticket price must be greater than $0.");
      return;
    }

    setError("");
    onUpdate(showtime.id, {
      movieId,
      theatreId,
      date,
      time,
      price: Number(price),
    });

    onClose();
  };

  const selectedTheatre = theatres.find((t) => t.id === theatreId);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Showtime">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
            {error}
          </div>
        )}

        {/* Select Movie */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-cine-muted">
            Movie *
          </label>
          <select
            value={movieId}
            onChange={(e) => setMovieId(e.target.value)}
            className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
          >
            {movies.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </div>

        {/* Select Theatre */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-cine-muted">
            Theatre / Auditorium *
          </label>
          <select
            value={theatreId}
            onChange={(e) => setTheatreId(e.target.value)}
            className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
          >
            {theatres.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} — Capacity: {t.capacity} seats ({t.rows}×{t.seatsPerRow})
              </option>
            ))}
          </select>
          {selectedTheatre && (
            <p className="mt-1 text-xs text-cine-muted">
              Capacity: <span className="font-semibold text-cine-gold">{selectedTheatre.capacity} seats</span> ({selectedTheatre.rows} rows × {selectedTheatre.seatsPerRow} seats/row)
            </p>
          )}
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">
              Show Date *
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">
              Show Time *
            </label>
            <input
              type="time"
              required
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-cine-muted">
            Ticket Price ($) *
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-cine-muted">
              $
            </span>
            <input
              type="number"
              step="0.50"
              min="0.5"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg pl-7 pr-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-cine-border pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-cine-border px-4 py-2 text-sm font-medium text-cine-muted hover:bg-cine-border/40 hover:text-cine-text"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-cine-gold px-4 py-2 text-sm font-semibold text-cine-bg transition-colors hover:bg-cine-goldhover"
          >
            Save Changes
          </button>
        </div>
      </form>
    </Modal>
  );
}
