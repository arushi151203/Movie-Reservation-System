export default function TheatreTable({ theatres, onEdit, onDelete }) {
  if (!theatres || theatres.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-cine-border bg-cine-panel/50 p-12 text-center">
        <svg
          className="mx-auto mb-3 h-10 w-10 text-cine-muted/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4"
          />
        </svg>
        <p className="text-base font-medium text-cine-text">No theatres found</p>
        <p className="mt-1 text-sm text-cine-muted">
          Try adjusting your search or click "Add Theatre" to create a new one.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-cine-border bg-cine-panel shadow-lg">
      <table className="w-full text-left text-sm text-cine-text">
        <thead className="border-b border-cine-border bg-cine-bg/60 text-xs uppercase tracking-wider text-cine-muted">
          <tr>
            <th scope="col" className="px-6 py-4">Theatre Name</th>
            <th scope="col" className="px-6 py-4">Capacity</th>
            <th scope="col" className="px-6 py-4">Description / Location</th>
            <th scope="col" className="px-6 py-4 text-center">Active Shows</th>
            <th scope="col" className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cine-border/50 font-body">
          {theatres.map((theatre) => {
            const totalCapacity = theatre.capacity || theatre.rows * theatre.seatsPerRow;
            return (
              <tr
                key={theatre.id}
                className="transition-colors hover:bg-cine-border/20"
              >
                {/* Name */}
                <td className="px-6 py-4 font-medium text-cine-text">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cine-gold/30 bg-cine-gold/10 text-cine-gold font-display font-semibold">
                      {theatre.name ? theatre.name.charAt(0).toUpperCase() : "T"}
                    </div>
                    <div>
                      <span className="block font-semibold">{theatre.name}</span>
                      <span className="text-xs text-cine-muted">ID: {theatre.id}</span>
                    </div>
                  </div>
                </td>

                {/* Capacity */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-cine-gold text-base">
                      {totalCapacity}
                    </span>
                    <span className="text-xs text-cine-muted">
                      ({theatre.rows} rows × {theatre.seatsPerRow} seats)
                    </span>
                  </div>
                </td>

                {/* Description */}
                <td className="px-6 py-4 max-w-xs truncate text-cine-muted">
                  {theatre.description || "No description provided"}
                </td>

                {/* Active Shows */}
                <td className="px-6 py-4 text-center whitespace-nowrap">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border ${
                      theatre.activeShows > 0
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-cine-border bg-cine-bg text-cine-muted"
                    }`}
                  >
                    <span
                      className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                        theatre.activeShows > 0 ? "bg-emerald-400" : "bg-cine-muted"
                      }`}
                    />
                    {theatre.activeShows} {theatre.activeShows === 1 ? "Show" : "Shows"}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(theatre)}
                      type="button"
                      className="inline-flex items-center gap-1 rounded-lg border border-cine-gold/30 bg-cine-gold/10 px-3 py-1.5 text-xs font-medium text-cine-gold transition-colors hover:bg-cine-gold hover:text-cine-bg"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(theatre)}
                      type="button"
                      className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500 hover:text-white"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
