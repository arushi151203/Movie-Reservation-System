// Service to manage data persistence, API integration, and seed defaults for CineVault

const API_BASE_URL = "http://localhost:5000/api";

const STORAGE_KEYS = {
  THEATRES: "cinevault_theatres",
  SHOWTIMES: "cinevault_showtimes",
  MOVIES: "cinevault_movies",
};

// Default seed movies for reference in showtimes
const INITIAL_MOVIES = [
  { id: "m1", title: "Dune: Part Two", duration: "166 min", rating: "PG-13", genre: "Sci-Fi / Adventure" },
  { id: "m2", title: "Oppenheimer", duration: "180 min", rating: "R", genre: "Biography / Drama" },
  { id: "m3", title: "Interstellar", duration: "169 min", rating: "PG-13", genre: "Sci-Fi / Drama" },
  { id: "m4", title: "Spider-Man: Across the Spider-Verse", duration: "140 min", rating: "PG", genre: "Animation / Action" },
  { id: "m5", title: "The Dark Knight", duration: "152 min", rating: "PG-13", genre: "Action / Crime" },
];

const INITIAL_THEATRES = [
  {
    id: "th-1",
    name: "Auditorium 1 - IMAX",
    rows: 10,
    seatsPerRow: 15,
    capacity: 150,
    description: "Main IMAX laser screen with 12-channel Dolby Atmos sound system.",
  },
  {
    id: "th-2",
    name: "Screen 2 - VIP Lounge",
    rows: 6,
    seatsPerRow: 8,
    capacity: 48,
    description: "Luxury plush recliner seats with in-seat dining service.",
  },
  {
    id: "th-3",
    name: "Screen 3 - Dolby Cinema",
    rows: 8,
    seatsPerRow: 12,
    capacity: 96,
    description: "Dolby Vision dual 4K laser projection with dual subwoofer audio.",
  },
];

const INITIAL_SHOWTIMES = [
  {
    id: "st-1",
    movieId: "m1",
    movieTitle: "Dune: Part Two",
    theatreId: "th-1",
    theatreName: "Auditorium 1 - IMAX",
    date: "2026-07-27",
    time: "14:30",
    price: 18.5,
    bookedSeats: 85,
    totalSeats: 150,
  },
  {
    id: "st-2",
    movieId: "m2",
    movieTitle: "Oppenheimer",
    theatreId: "th-1",
    theatreName: "Auditorium 1 - IMAX",
    date: "2026-07-27",
    time: "18:45",
    price: 18.5,
    bookedSeats: 120,
    totalSeats: 150,
  },
  {
    id: "st-3",
    movieId: "m3",
    movieTitle: "Interstellar",
    theatreId: "th-2",
    theatreName: "Screen 2 - VIP Lounge",
    date: "2026-07-28",
    time: "16:00",
    price: 24.0,
    bookedSeats: 36,
    totalSeats: 48,
  },
  {
    id: "st-4",
    movieId: "m4",
    movieTitle: "Spider-Man: Across the Spider-Verse",
    theatreId: "th-3",
    theatreName: "Screen 3 - Dolby Cinema",
    date: "2026-07-28",
    time: "19:15",
    price: 15.0,
    bookedSeats: 42,
    totalSeats: 96,
  },
];

// Async fetch from Express API to update local storage
export async function syncDataFromAPI() {
  try {
    const [theatresRes, showtimesRes] = await Promise.all([
      fetch(`${API_BASE_URL}/theatres`).then((r) => r.json()).catch(() => null),
      fetch(`${API_BASE_URL}/showtimes`).then((r) => r.json()).catch(() => null),
    ]);

    if (theatresRes && theatresRes.success && Array.isArray(theatresRes.data) && theatresRes.data.length > 0) {
      const formatted = theatresRes.data.map((t) => ({ ...t, id: t._id || t.id }));
      localStorage.setItem(STORAGE_KEYS.THEATRES, JSON.stringify(formatted));
    }
    if (showtimesRes && showtimesRes.success && Array.isArray(showtimesRes.data) && showtimesRes.data.length > 0) {
      const formatted = showtimesRes.data.map((st) => ({ ...st, id: st._id || st.id }));
      localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(formatted));
    }
  } catch (err) {
    console.warn("API sync error:", err);
  }
}

// Initial local storage setup
function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.THEATRES)) {
    localStorage.setItem(STORAGE_KEYS.THEATRES, JSON.stringify(INITIAL_THEATRES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SHOWTIMES)) {
    localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(INITIAL_SHOWTIMES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.MOVIES)) {
    localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(INITIAL_MOVIES));
  }
  syncDataFromAPI();
}

initStorage();

export const dataService = {
  // --- MOVIES ---
  getMovies() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MOVIES);
      return data ? JSON.parse(data) : INITIAL_MOVIES;
    } catch {
      return INITIAL_MOVIES;
    }
  },

  // --- THEATRES ---
  getTheatres() {
    try {
      const theatresData = localStorage.getItem(STORAGE_KEYS.THEATRES);
      const theatres = theatresData ? JSON.parse(theatresData) : INITIAL_THEATRES;
      const showtimes = this.getShowtimes();

      return theatres.map((t) => {
        const id = t.id || t._id;
        const activeShowsCount = showtimes.filter((st) => st.theatreId === id || st.theatreName === t.name).length;
        const capacity = (Number(t.rows) || 0) * (Number(t.seatsPerRow) || 0);
        return {
          ...t,
          id,
          capacity: capacity > 0 ? capacity : t.capacity,
          activeShows: activeShowsCount,
        };
      });
    } catch (e) {
      console.error("Error reading theatres:", e);
      return INITIAL_THEATRES;
    }
  },

  async addTheatre(theatreData) {
    const rows = Number(theatreData.rows);
    const seatsPerRow = Number(theatreData.seatsPerRow);
    const payload = {
      name: theatreData.name.trim(),
      rows,
      seatsPerRow,
      capacity: rows * seatsPerRow,
      description: theatreData.description ? theatreData.description.trim() : "",
    };

    try {
      const res = await fetch(`${API_BASE_URL}/theatres`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success && result.data) {
        const created = { ...result.data, id: result.data._id || result.data.id };
        const theatres = this.getTheatres();
        const updated = [created, ...theatres];
        localStorage.setItem(STORAGE_KEYS.THEATRES, JSON.stringify(updated));
        return created;
      }
    } catch (err) {
      console.error("Error calling POST /api/theatres:", err);
    }

    const fallback = { id: `th-${Date.now()}`, ...payload, activeShows: 0 };
    const theatres = this.getTheatres();
    const updated = [fallback, ...theatres];
    localStorage.setItem(STORAGE_KEYS.THEATRES, JSON.stringify(updated));
    return fallback;
  },

  async updateTheatre(id, theatreData) {
    const rows = Number(theatreData.rows);
    const seatsPerRow = Number(theatreData.seatsPerRow);
    const newCapacity = rows * seatsPerRow;

    const payload = {
      name: theatreData.name.trim(),
      rows,
      seatsPerRow,
      capacity: newCapacity,
      description: theatreData.description ? theatreData.description.trim() : "",
    };

    try {
      await fetch(`${API_BASE_URL}/theatres/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Error calling PUT /api/theatres:", err);
    }

    const theatres = this.getTheatres();
    const updated = theatres.map((t) => (t.id === id ? { ...t, ...payload } : t));
    localStorage.setItem(STORAGE_KEYS.THEATRES, JSON.stringify(updated));
    return updated.find((t) => t.id === id);
  },

  async deleteTheatre(id) {
    try {
      await fetch(`${API_BASE_URL}/theatres/${id}`, { method: "DELETE" });
    } catch (err) {
      console.error("Error calling DELETE /api/theatres:", err);
    }

    const theatres = this.getTheatres().filter((t) => t.id !== id);
    localStorage.setItem(STORAGE_KEYS.THEATRES, JSON.stringify(theatres));

    const showtimes = this.getShowtimes().filter((st) => st.theatreId !== id);
    localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(showtimes));
  },

  // --- SHOWTIMES ---
  getShowtimes() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SHOWTIMES);
      const showtimes = data ? JSON.parse(data) : INITIAL_SHOWTIMES;
      return showtimes.map((st) => {
        const booked = Number(st.bookedSeats) || 0;
        const total = Number(st.totalSeats) || 100;
        const occupancy = Math.min(100, Math.round((booked / total) * 100));
        return {
          ...st,
          id: st.id || st._id,
          occupancy,
        };
      });
    } catch (e) {
      console.error("Error reading showtimes:", e);
      return INITIAL_SHOWTIMES;
    }
  },

  async addShowtime(showtimeData) {
    const theatres = this.getTheatres();
    const movies = this.getMovies();

    const theatre = theatres.find((t) => (t.id || t._id) === showtimeData.theatreId);
    const movie = movies.find((m) => (m.id || m._id) === showtimeData.movieId);

    const totalSeats = theatre ? theatre.capacity : 100;

    const payload = {
      movieId: showtimeData.movieId,
      movieTitle: movie ? movie.title : showtimeData.movieTitle || "Selected Movie",
      theatreId: showtimeData.theatreId,
      theatreName: theatre ? theatre.name : showtimeData.theatreName || "Selected Theatre",
      date: showtimeData.date,
      time: showtimeData.time,
      price: Number(showtimeData.price),
      bookedSeats: Number(showtimeData.bookedSeats || 0),
      totalSeats,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/showtimes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success && result.data) {
        const savedItem = { ...result.data, id: result.data._id || result.data.id };
        const showtimes = this.getShowtimes();
        const updated = [savedItem, ...showtimes];
        localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(updated));
        return savedItem;
      }
    } catch (err) {
      console.error("Error calling POST /api/showtimes:", err);
    }

    const fallback = { id: `st-${Date.now()}`, ...payload };
    const showtimes = this.getShowtimes();
    const updated = [fallback, ...showtimes];
    localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(updated));
    return fallback;
  },

  async updateShowtime(id, showtimeData) {
    const theatres = this.getTheatres();
    const movies = this.getMovies();

    const theatre = theatres.find((t) => (t.id || t._id) === showtimeData.theatreId);
    const movie = movies.find((m) => (m.id || m._id) === showtimeData.movieId);

    const payload = {
      movieId: showtimeData.movieId,
      movieTitle: movie ? movie.title : showtimeData.movieTitle,
      theatreId: showtimeData.theatreId,
      theatreName: theatre ? theatre.name : showtimeData.theatreName,
      date: showtimeData.date,
      time: showtimeData.time,
      price: Number(showtimeData.price),
      bookedSeats: Number(showtimeData.bookedSeats || 0),
    };

    try {
      await fetch(`${API_BASE_URL}/showtimes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Error calling PUT /api/showtimes:", err);
    }

    const showtimes = this.getShowtimes();
    const updated = showtimes.map((st) => {
      if (st.id === id) {
        return {
          ...st,
          ...payload,
          totalSeats: theatre ? theatre.capacity : st.totalSeats,
        };
      }
      return st;
    });

    localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(updated));
    return updated.find((st) => st.id === id);
  },

  async deleteShowtime(id) {
    try {
      await fetch(`${API_BASE_URL}/showtimes/${id}`, { method: "DELETE" });
    } catch (err) {
      console.error("Error calling DELETE /api/showtimes:", err);
    }

    const showtimes = this.getShowtimes().filter((st) => st.id !== id);
    localStorage.setItem(STORAGE_KEYS.SHOWTIMES, JSON.stringify(showtimes));
  },
};
