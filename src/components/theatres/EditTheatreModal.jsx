import { useState, useEffect } from "react";
import Modal from "../Modal";

export default function EditTheatreModal({ isOpen, onClose, theatre, onUpdate }) {
  const [name, setName] = useState("");
  const [rows, setRows] = useState(10);
  const [seatsPerRow, setSeatsPerRow] = useState(12);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (theatre) {
      setName(theatre.name || "");
      setRows(theatre.rows || 10);
      setSeatsPerRow(theatre.seatsPerRow || 12);
      setDescription(theatre.description || "");
      setError("");
    }
  }, [theatre, isOpen]);

  const computedCapacity = (Number(rows) || 0) * (Number(seatsPerRow) || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Theatre name is required.");
      return;
    }
    if (rows <= 0 || seatsPerRow <= 0) {
      setError("Rows and Seats per Row must be greater than 0.");
      return;
    }

    setError("");
    onUpdate(theatre.id, {
      name: name.trim(),
      rows: Number(rows),
      seatsPerRow: Number(seatsPerRow),
      description: description.trim(),
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Theatre">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
            {error}
          </div>
        )}

        {/* Name */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-cine-muted">
            Theatre Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
          />
        </div>

        {/* Layout Grid (Rows x SeatsPerRow) */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">
              Rows *
            </label>
            <input
              type="number"
              min="1"
              max="50"
              required
              value={rows}
              onChange={(e) => setRows(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-cine-muted">
              Seats Per Row *
            </label>
            <input
              type="number"
              min="1"
              max="50"
              required
              value={seatsPerRow}
              onChange={(e) => setSeatsPerRow(e.target.value)}
              className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Live Capacity Auto-Calculation Preview */}
        <div className="rounded-lg border border-cine-gold/30 bg-cine-gold/10 p-3 flex items-center justify-between">
          <div>
            <span className="block text-xs font-medium text-cine-muted uppercase tracking-wider">
              Updated Capacity
            </span>
            <span className="text-xs text-cine-muted">
              {rows || 0} rows × {seatsPerRow || 0} seats/row
            </span>
          </div>
          <div className="font-display text-2xl font-bold text-cine-gold">
            {computedCapacity} <span className="text-xs text-cine-muted font-body font-normal">seats</span>
          </div>
        </div>

        {/* Description / Location */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-cine-muted">
            Description / Location Notes
          </label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-cine-border bg-cine-bg px-3 py-2 text-sm text-cine-text focus:border-cine-gold focus:outline-none"
          />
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
