import { useState, useEffect } from "react";
import { dataService } from "../../services/dataService";
import ShowtimeTable from "../../components/showtimes/ShowtimeTable";
import AddShowtimeModal from "../../components/showtimes/AddShowtimeModal";
import EditShowtimeModal from "../../components/showtimes/EditShowtimeModal";
import Modal from "../../components/Modal";

export default function Showtimes() {
  const [showtimes, setShowtimes] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [movies, setMovies] = useState([]);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTheatreId, setSelectedTheatreId] = useState("all");
  const [selectedMovieId, setSelectedMovieId] = useState("all");
  const [selectedDate, setSelectedDate] = useState("");

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingShowtime, setEditingShowtime] = useState(null);
  const [deletingShowtime, setDeletingShowtime] = useState(null);

  const refreshData = async () => {
    await dataService.syncDataFromAPI?.();
    const sList = dataService.getShowtimes();
    const tList = dataService.getTheatres();
    const mList = dataService.getMovies();
    setShowtimes(sList);
    setTheatres(tList);
    setMovies(mList);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleAddShowtime = async (data) => {
    await dataService.addShowtime(data);
    refreshData();
  };

  const handleUpdateShowtime = async (id, data) => {
    await dataService.updateShowtime(id, data);
    refreshData();
  };

  const handleDeleteConfirm = async () => {
    if (deletingShowtime) {
      await dataService.deleteShowtime(deletingShowtime.id);
      setDeletingShowtime(null);
      refreshData();
    }
  };

  // Filter showtimes logic
  const filteredShowtimes = showtimes.filter((st) => {
    const query = searchTerm.toLowerCase().trim();
    const matchesSearch =
      st.movieTitle.toLowerCase().includes(query) ||
      st.theatreName.toLowerCase().includes(query);

    const matchesTheatre =
      selectedTheatreId === "all" || st.theatreId === selectedTheatreId;
    const matchesMovie =
      selectedMovieId === "all" || st.movieId === selectedMovieId;
    const matchesDate = !selectedDate || st.date === selectedDate;

    return matchesSearch && matchesTheatre && matchesMovie && matchesDate;
  });

  // Calculate stats
  const totalShowtimes = showtimes.length;
  const avgPrice =
    totalShowtimes > 0
      ? (showtimes.reduce((acc, st) => acc + (st.price || 0), 0) / totalShowtimes).toFixed(2)
      : "0.00";
  const totalBooked = showtimes.reduce((acc, st) => acc + (st.bookedSeats || 0), 0);
  const totalSeatsAll = showtimes.reduce((acc, st) => acc + (st.totalSeats || 100), 0);
  const avgOccupancy =
    totalSeatsAll > 0 ? Math.round((totalBooked / totalSeatsAll) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-cine-text sm:text-3xl">
            Showtimes Management
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-cine-muted">
            Schedule screenings, manage pricing, view occupancy rates, and track ticket availability.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-cine-gold px-4 py-2.5 text-sm font-semibold text-cine-bg transition-colors hover:bg-cine-goldhover shadow-lg shadow-cine-gold/10"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Showtime
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Scheduled Showtimes
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cine-gold/10 text-cine-gold">
              🗓️
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-cine-text">{totalShowtimes}</p>
        </div>

        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Average Ticket Price
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cine-gold/10 text-cine-gold">
              💵
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-cine-gold">${avgPrice}</p>
        </div>

        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Average Occupancy Rate
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              📊
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-emerald-400">
            {avgOccupancy}% <span className="text-xs font-body font-normal text-cine-muted">({totalBooked}/{totalSeatsAll} seats)</span>
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="space-y-3 rounded-xl border border-cine-border bg-cine-panel p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          {/* Search bar */}
          <div className="relative md:col-span-1">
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
              placeholder="Search movie or theatre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg pl-9 pr-3 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
            />
          </div>

          {/* Filter: Theatre */}
          <div>
            <select
              value={selectedTheatreId}
              onChange={(e) => setSelectedTheatreId(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            >
              <option value="all">All Theatres</option>
              {theatres.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Filter: Movie */}
          <div>
            <select
              value={selectedMovieId}
              onChange={(e) => setSelectedMovieId(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            >
              <option value="all">All Movies</option>
              {movies.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>

          {/* Filter: Date */}
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
            {selectedDate && (
              <button
                type="button"
                onClick={() => setSelectedDate("")}
                className="rounded-lg border border-cine-border bg-cine-bg px-2.5 py-2 text-xs font-medium text-cine-muted hover:text-cine-text"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-cine-border/50 pt-2 text-xs text-cine-muted">
          <span>
            Showing <span className="font-semibold text-cine-text">{filteredShowtimes.length}</span> of{" "}
            <span className="font-semibold text-cine-text">{showtimes.length}</span> showtimes
          </span>
          {(searchTerm || selectedTheatreId !== "all" || selectedMovieId !== "all" || selectedDate) && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedTheatreId("all");
                setSelectedMovieId("all");
                setSelectedDate("");
              }}
              className="text-cine-gold hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Responsive Showtime Table */}
      <ShowtimeTable
        showtimes={filteredShowtimes}
        onEdit={(st) => setEditingShowtime(st)}
        onDelete={(st) => setDeletingShowtime(st)}
      />

      {/* Add Showtime Modal */}
      <AddShowtimeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddShowtime}
      />

      {/* Edit Showtime Modal */}
      <EditShowtimeModal
        isOpen={!!editingShowtime}
        onClose={() => setEditingShowtime(null)}
        showtime={editingShowtime}
        onUpdate={handleUpdateShowtime}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingShowtime}
        onClose={() => setDeletingShowtime(null)}
        title="Delete Showtime Confirmation"
      >
        <div className="space-y-4">
          <p className="text-sm text-cine-muted">
            Are you sure you want to cancel and delete the showtime for{" "}
            <span className="font-semibold text-cine-text">
              "{deletingShowtime?.movieTitle}"
            </span>{" "}
            at <span className="font-semibold text-cine-text">{deletingShowtime?.theatreName}</span> on{" "}
            <span className="font-mono text-cine-text">{deletingShowtime?.date} ({deletingShowtime?.time})</span>?
          </p>
          {deletingShowtime?.bookedSeats > 0 && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
              ⚠️ Alert: {deletingShowtime.bookedSeats} seats have already been booked for this showtime. Deleting it will affect member reservations!
            </div>
          )}
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-cine-border pt-4">
            <button
              type="button"
              onClick={() => setDeletingShowtime(null)}
              className="rounded-lg border border-cine-border px-4 py-2 text-sm font-medium text-cine-muted hover:bg-cine-border/40 hover:text-cine-text"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
              Delete Showtime
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
