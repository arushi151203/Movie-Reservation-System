import { useState, useEffect } from "react";
import { dataService } from "../../services/dataService";
import TheatreTable from "../../components/theatres/TheatreTable";
import AddTheatreModal from "../../components/theatres/AddTheatreModal";
import EditTheatreModal from "../../components/theatres/EditTheatreModal";
import Modal from "../../components/Modal";

export default function Theatres() {
  const [theatres, setTheatres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTheatre, setEditingTheatre] = useState(null);
  const [deletingTheatre, setDeletingTheatre] = useState(null);

  const refreshTheatres = async () => {
    await dataService.syncDataFromAPI?.();
    const list = dataService.getTheatres();
    setTheatres(list);
  };

  useEffect(() => {
    refreshTheatres();
  }, []);

  const handleAddTheatre = async (data) => {
    await dataService.addTheatre(data);
    refreshTheatres();
  };

  const handleUpdateTheatre = async (id, data) => {
    await dataService.updateTheatre(id, data);
    refreshTheatres();
  };

  const handleDeleteConfirm = async () => {
    if (deletingTheatre) {
      await dataService.deleteTheatre(deletingTheatre.id);
      setDeletingTheatre(null);
      refreshTheatres();
    }
  };

  // Search filter logic
  const filteredTheatres = theatres.filter((t) => {
    const query = searchTerm.toLowerCase().trim();
    return (
      t.name.toLowerCase().includes(query) ||
      (t.description && t.description.toLowerCase().includes(query))
    );
  });

  // Calculate summary metrics
  const totalTheatres = theatres.length;
  const totalCapacity = theatres.reduce((acc, t) => acc + (t.capacity || 0), 0);
  const totalActiveShows = theatres.reduce((acc, t) => acc + (t.activeShows || 0), 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-cine-text sm:text-3xl">
            Theatres Management
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-cine-muted">
            Configure screens, row layouts, seating capacities, and auditorium details.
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
          Add Theatre
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Total Auditoriums
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cine-gold/10 text-cine-gold">
              🏛️
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-cine-text">{totalTheatres}</p>
        </div>

        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Total Seating Capacity
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cine-gold/10 text-cine-gold">
              🪑
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-cine-gold">
            {totalCapacity} <span className="text-xs font-body font-normal text-cine-muted">seats</span>
          </p>
        </div>

        <div className="rounded-xl border border-cine-border bg-cine-panel p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-cine-muted">
              Active Showtimes
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              🎬
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-emerald-400">{totalActiveShows}</p>
        </div>
      </div>

      {/* Search & Controls */}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-cine-border bg-cine-panel p-4">
        <div className="relative flex-1 max-w-md">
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
            placeholder="Search theatres by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-cine-border bg-cine-bg pl-9 pr-4 py-2 text-sm text-cine-text placeholder-cine-muted focus:border-cine-gold focus:outline-none"
          />
        </div>
        <div className="text-xs text-cine-muted">
          Showing <span className="font-semibold text-cine-text">{filteredTheatres.length}</span> of{" "}
          <span className="font-semibold text-cine-text">{theatres.length}</span> theatres
        </div>
      </div>

      {/* Responsive Theatre Table */}
      <TheatreTable
        theatres={filteredTheatres}
        onEdit={(theatre) => setEditingTheatre(theatre)}
        onDelete={(theatre) => setDeletingTheatre(theatre)}
      />

      {/* Add Theatre Modal */}
      <AddTheatreModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTheatre}
      />

      {/* Edit Theatre Modal */}
      <EditTheatreModal
        isOpen={!!editingTheatre}
        onClose={() => setEditingTheatre(null)}
        theatre={editingTheatre}
        onUpdate={handleUpdateTheatre}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingTheatre}
        onClose={() => setDeletingTheatre(null)}
        title="Delete Theatre Confirmation"
      >
        <div className="space-y-4">
          <p className="text-sm text-cine-muted">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-cine-text">
              "{deletingTheatre?.name}"
            </span>
            ? This will also remove any showtimes associated with this auditorium.
          </p>
          {deletingTheatre?.activeShows > 0 && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
              ⚠️ Warning: This theatre has {deletingTheatre.activeShows} active showtimes.
            </div>
          )}
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-cine-border pt-4">
            <button
              type="button"
              onClick={() => setDeletingTheatre(null)}
              className="rounded-lg border border-cine-border px-4 py-2 text-sm font-medium text-cine-muted hover:bg-cine-border/40 hover:text-cine-text"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
              Delete Theatre
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
