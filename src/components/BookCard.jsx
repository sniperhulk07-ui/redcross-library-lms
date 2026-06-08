import { FaBook, FaStar, FaCheckCircle, FaTimesCircle, FaUser } from "react-icons/fa";

export default function BookCard({ book, compact = false }) {
  const available = book.availableCopies > 0;

  return (
    <article className="card group overflow-hidden hover:-translate-y-1 hover:shadow-cardhover">
      {/* Cover */}
      <div
        className="relative flex h-40 items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${book.coverColor} 0%, #1A1A1A 140%)`,
        }}
      >
        <FaBook className="text-white/30 transition-transform duration-500 group-hover:scale-110" size={48} />
        <span
          className={`badge absolute right-3 top-3 ${
            available ? "bg-white/95 text-green-700" : "bg-white/95 text-redcross"
          }`}
        >
          {available ? <FaCheckCircle /> : <FaTimesCircle />}
          {available ? `${book.availableCopies} available` : "Checked out"}
        </span>
        <span className="badge absolute left-3 top-3 bg-black/40 text-white backdrop-blur-sm">
          {book.callNumber}
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="line-clamp-2 font-display text-base font-600 leading-snug text-ink">
          {book.title}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink-muted">
          <FaUser size={11} /> {book.author}
        </p>

        {!compact && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
            <span>{book.publisher}</span>
            <span>·</span>
            <span>{book.year}</span>
            <span>·</span>
            <span>{book.edition}</span>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-mist-300 pt-3">
          <span className="flex items-center gap-1 text-sm font-semibold text-ink">
            <FaStar className="text-amber-400" size={13} /> {book.rating}
          </span>
          <button
            disabled={!available}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              available
                ? "bg-redcross/10 text-redcross hover:bg-redcross hover:text-white"
                : "cursor-not-allowed bg-mist-200 text-ink-muted"
            }`}
          >
            {available ? "Reserve" : "Notify me"}
          </button>
        </div>
      </div>
    </article>
  );
}
