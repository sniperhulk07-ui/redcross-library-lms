import { useEffect, useRef, useState } from "react";
import { FaSearch } from "react-icons/fa";

const placeholders = [
  "Search by title…",
  "Search by author…",
  "Try “First Aid”…",
  "Search by ISBN…",
  "Try “Disaster Management”…",
];

export default function SearchBar({ value, onChange, onSubmit, large = false }) {
  const [phIndex, setPhIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  // Rotate placeholder text for the "animated" effect when empty & unfocused.
  useEffect(() => {
    if (value || focused) return;
    const t = setInterval(() => setPhIndex((i) => (i + 1) % placeholders.length), 2600);
    return () => clearInterval(t);
  }, [value, focused]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`group relative flex w-full items-center overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        focused
          ? "border-redcross shadow-cardhover ring-4 ring-redcross/10"
          : "border-mist-300 shadow-soft"
      } ${large ? "h-14" : "h-12"}`}
    >
      <span
        className={`grid place-items-center pl-4 text-redcross transition-transform duration-300 ${
          focused ? "scale-110" : ""
        }`}
      >
        <FaSearch size={large ? 18 : 15} />
      </span>
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={focused ? "Search the catalogue…" : placeholders[phIndex]}
        className={`h-full w-full bg-transparent px-3 text-ink outline-none placeholder:text-ink-muted ${
          large ? "text-base" : "text-sm"
        }`}
      />
      <button
        type="submit"
        className={`m-1.5 shrink-0 rounded-xl bg-redcross font-semibold text-white transition-all hover:bg-redcross-600 active:scale-95 ${
          large ? "px-6 py-2.5 text-sm" : "px-4 py-2 text-xs"
        }`}
      >
        Search
      </button>
    </form>
  );
}
