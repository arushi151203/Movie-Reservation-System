export default function ShowtimeTable({ showtimes, onEdit, onDelete }) {
  if (!showtimes || showtimes.length === 0) {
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
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-base font-medium text-cine-text">No showtimes found</p>
        <p className="mt-1 text-sm text-cine-muted">
          Try adjusting your search filters or click "Add Showtime" to schedule a session.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-cine-border bg-cine-panel shadow-lg">
      <table className="w-full text-left text-sm text-cine-text">
        <thead className="border-b border-cine-border bg-cine-bg/60 text-xs uppercase tracking-wider text-cine-muted">
          <tr>
            <th scope="col" className="px-6 py-4">Movie</th>
            <th scope="col" className="px-6 py-4">Theatre</th>
            <th scope="col" className="px-6 py-4">Date & Time</th>
            <th scope="col" className="px-6 py-4">Price</th>
            <th scope="col" className="px-6 py-4">Occupancy</th>
            <th scope="col" className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cine-border/50 font-body">
          {showtimes.map((st) => {
            const occupancy = st.occupancy ?? Math.round(((st.bookedSeats || 0) / (st.totalSeats || 100)) * 100);

            // Progress bar color according to occupancy level
            let progressColor = "bg-emerald-500";
            let textColor = "text-emerald-400";
            if (occupancy >= 85) {
              progressColor = "bg-rose-500";
              textColor = "text-rose-400";
            } else if (occupancy >= 50) {
              progressColor = "bg-cine-gold";
              textColor = "text-cine-gold";
            }

            return (
              <tr key={st.id} className="transition-colors hover:bg-cine-border/20">
                {/* Movie */}
                <td className="px-6 py-4 font-medium text-cine-text">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cine-border bg-cine-bg text-cine-gold">
                      🎬
                    </div>
                    <div>
                      <span className="block font-semibold text-cine-text">{st.movieTitle}</span>
                      <span className="text-xs text-cine-muted">ID: {st.id}</span>
                    </div>
                  </div>
                </td>

                {/* Theatre */}
                <td className="px-6 py-4 whitespace-nowrap text-cine-text font-medium">
                  {st.theatreName}
                </td>

                {/* Date & Time */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <span className="block font-medium text-cine-text">{st.date}</span>
                    <span className="text-xs text-cine-muted font-mono">{st.time}</span>
                  </div>
                </td>

                {/* Price */}
                <td className="px-6 py-4 whitespace-nowrap font-semibold text-cine-gold">
                  ${Number(st.price).toFixed(2)}
                </td>

                {/* Occupancy Progress Bar */}
                <td className="px-6 py-4 min-w-[180px]">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-semibold ${textColor}`}>{occupancy}%</span>
                      <span className="text-cine-muted">
                        {st.bookedSeats || 0} / {st.totalSeats || 100} seats
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-cine-bg">
                      <div
                        className={`h-full transition-all duration-300 ${progressColor}`}
                        style={{ width: `${occupancy}%` }}
                      />
                    </div>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(st)}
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
                      onClick={() => onDelete(st)}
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
