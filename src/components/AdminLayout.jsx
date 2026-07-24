import { NavLink, Outlet } from "react-router-dom";

const tabs = [
  { to: "/admin", label: "Overview", end: true },
  { to: "/admin/movies", label: "Movies" },
  { to: "/admin/theatres", label: "Theatres" },
  { to: "/admin/showtimes", label: "Showtimes" },
];

export default function AdminLayout() {
  const tabClass = ({ isActive }) =>
    `border-b-2 pb-3 text-sm transition-colors ${
      isActive
        ? "border-cine-gold text-cine-gold"
        : "border-transparent text-cine-muted hover:text-cine-text"
    }`;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl">Admin Dashboard</h1>
        <span className="rounded-full border border-cine-gold px-3 py-1 text-xs text-cine-gold">
          Administrator
        </span>
      </div>

      {/* Tab nav — Aravind owns Theatres + Showtimes, Shyam owns Overview,
          Ashmita owns the Movies tab UI */}
      <nav className="mb-8 flex gap-6 border-b border-cine-border">
        {tabs.map((tab) => (
          <NavLink key={tab.to} to={tab.to} end={tab.end} className={tabClass}>
            {tab.label}
          </NavLink>
        ))}
      </nav>

      {/* Each tab's page renders here */}
      <Outlet />
    </div>
  );
}
