import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import BookCard from "./BookCard.jsx";

export default function Carousel({ books = [] }) {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {books.map((b) => (
          <div key={b.id} className="w-64 shrink-0 snap-start sm:w-72">
            <BookCard book={b} compact />
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        onClick={() => scroll("left")}
        className="absolute -left-3 top-1/2 hidden -translate-y-1/2 place-items-center rounded-full border border-mist-300 bg-white p-3 text-ink shadow-soft transition-colors hover:bg-redcross hover:text-white md:grid"
        aria-label="Scroll left"
      >
        <FaChevronLeft size={14} />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute -right-3 top-1/2 hidden -translate-y-1/2 place-items-center rounded-full border border-mist-300 bg-white p-3 text-ink shadow-soft transition-colors hover:bg-redcross hover:text-white md:grid"
        aria-label="Scroll right"
      >
        <FaChevronRight size={14} />
      </button>
    </div>
  );
}
