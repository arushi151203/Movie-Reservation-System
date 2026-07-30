import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./auth/ProtectedRoute";
import RoleRoute from "./auth/RoleRoute";

import Layout from "./components/Layout";
import AdminLayout from "./components/AdminLayout";

import MemberPage from "./pages/MemberPage";
import SeatSelectionPage from "./pages/SeatSelectionPage";

import Theatres from "./pages/admin/Theatres";
import Showtimes from "./pages/admin/Showtimes";

/* ---------- Temporary Pages ---------- */

const AdminOverview = () => (
  <div>
    <h2 className="text-2xl font-bold mb-4">
      Overview
    </h2>

    <p>Welcome Administrator.</p>

    <p>Dashboard statistics are shown above.</p>
  </div>
);

const AdminMovies = () => (
  <div>
    <h2 className="text-2xl font-bold mb-4">
      Movies
    </h2>

    <p>Movie Management Page</p>
  </div>
);

const MyBookings = () => (
  <div>
    <h2 className="text-2xl font-bold">
      My Bookings
    </h2>
  </div>
);

const Checkout = () => (
  <div>
    <h2 className="text-2xl font-bold">
      Checkout
    </h2>
  </div>
);

const FilmDetails = () => (
  <div>
    <h2 className="text-2xl font-bold">
      Film Details
    </h2>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <Routes>

          {/* ================= Landing Page ================= */}

          <Route
            path="/"
            element={
              <Layout>
                <MemberPage />
              </Layout>
            }
          />

          {/* ================= Member ================= */}

          <Route
            path="/member"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/films"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/films/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <FilmDetails />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/films/:id/seats"
            element={
              <ProtectedRoute>
                <Layout>
                  <SeatSelectionPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Layout>
                  <Checkout />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <Layout>
                  <MyBookings />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ================= Admin ================= */}

          <Route
            path="/admin"
            element={
              <RoleRoute role="admin">
                <Layout>
                  <AdminLayout />
                </Layout>
              </RoleRoute>
            }
          >
            <Route
              index
              element={<AdminOverview />}
            />

            <Route
              path="movies"
              element={<AdminMovies />}
            />

            <Route
              path="theatres"
              element={<Theatres />}
            />

            <Route
              path="showtimes"
              element={<Showtimes />}
            />
          </Route>

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}