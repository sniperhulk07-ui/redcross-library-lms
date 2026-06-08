import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // Build a compact page list with ellipses
  const pages = [];
  const push = (p) => pages.push(p);
  const range = 1;

  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || (p >= page - range && p <= page + range)) {
      push(p);
    } else if (pages[pages.length - 1] !== "…") {
      push("…");
    }
  }

  return (
    <nav className="mt-10 flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="grid h-9 w-9 place-items-center rounded-lg border border-mist-300 bg-white text-ink-soft transition-colors hover:border-redcross hover:text-redcross disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Previous page"
      >
        <FaChevronLeft size={12} />
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`e-${i}`} className="px-2 text-ink-muted">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`h-9 min-w-9 rounded-lg border px-2.5 text-sm font-semibold transition-colors ${
              p === page
                ? "border-redcross bg-redcross text-white"
                : "border-mist-300 bg-white text-ink-soft hover:border-redcross hover:text-redcross"
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className="grid h-9 w-9 place-items-center rounded-lg border border-mist-300 bg-white text-ink-soft transition-colors hover:border-redcross hover:text-redcross disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Next page"
      >
        <FaChevronRight size={12} />
      </button>
    </nav>
  );
}
