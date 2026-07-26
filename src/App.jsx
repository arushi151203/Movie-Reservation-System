import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import AdminLayout from "./components/AdminLayout";

import SeatSelectionPage from "./pages/SeatSelectionPage";

// --- Replace these with real pages as each branch is built ---
// Rakesh:             components/SignInModal, components/RegisterModal
// Lambadi Saikiran:   pages/FilmsPage
// Ashmita:            pages/FilmDetailPage, pages/admin/AdminMovies
// Sanika:             pages/OrderSummaryPage, pages/PaymentPage, pages/BookingConfirmedPage
// Poojitha:           pages/MyBookingsPage
// Aravind:            pages/admin/AdminTheatres, pages/admin/AdminShowtimes
// Shyam:              pages/admin/AdminOverview

const Placeholder = ({ label }) => (
  <div className="rounded-lg border border-dashed border-cine-border p-10 text-center text-cine-muted">
    {label} — build this in your feature branch
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route
            path="/films"
            element={
              <Layout>
                <Placeholder label="Films listing" />
              </Layout>
            }
          />

          <Route
            path="/films/:id"
            element={
              <Layout>
                <Placeholder label="Film detail + showtimes" />
              </Layout>
            }
          />

          {/* ✅ Your Task */}
          <Route
            path="/films/:id/seats"
            element={
              <Layout>
                <SeatSelectionPage />
              </Layout>
            }
          />

          <Route
            path="/checkout"
            element={
              <Layout>
                <Placeholder label="Order summary + payment" />
              </Layout>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <Layout>
                <Placeholder label="My bookings" />
              </Layout>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <Layout>
                <AdminLayout />
              </Layout>
            }
          >
            <Route
              index
              element={<Placeholder label="Admin overview" />}
            />

            <Route
              path="movies"
              element={<Placeholder label="Admin movies" />}
            />

            <Route
              path="theatres"
              element={<Placeholder label="Admin theatres" />}
            />

            <Route
              path="showtimes"
              element={<Placeholder label="Admin showtimes" />}
            />
          </Route>

          <Route
            path="/"
            element={
              <Layout>
                <Placeholder label="Redirect to /films" />
              </Layout>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}