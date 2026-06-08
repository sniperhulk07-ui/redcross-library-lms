import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { FaFilter, FaTimes, FaBookOpen } from "react-icons/fa";
import SearchBar from "../components/SearchBar.jsx";
import BookCard from "../components/BookCard.jsx";
import Pagination from "../components/Pagination.jsx";
import bookService from "../services/bookService.js";

const availabilityOptions = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Checked out" },
];

export default function Catalogue() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [search, setSearch] = useState(params.get("q") || "");
  const [subject, setSubject] = useState(params.get("subject") || "");
  const [availability, setAvailability] = useState("all");
  const [page, setPage] = useState(1);

  const [subjects, setSubjects] = useState([]);
  const [data, setData] = useState({ items: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    bookService.getSubjects().then(setSubjects);
  }, []);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    const res = await bookService.getBooks({ search, subject, availability, page, pageSize: 9 });
    setData(res);
    setLoading(false);
  }, [search, subject, availability, page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // Keep URL in sync
  useEffect(() => {
    const next = {};
    if (search) next.q = search;
    if (subject) next.subject = subject;
    setParams(next, { replace: true });
  }, [search, subject, setParams]);

  const runSearch = (q) => {
    setSearch(q);
    setPage(1);
  };

  const clearFilters = () => {
    setSubject("");
    setAvailability("all");
    setSearch("");
    setQuery("");
    setPage(1);
  };

  const hasFilters = subject || availability !== "all" || search;

  return (
    <div>
      {/* Header */}
      <section className="bg-ink py-14 text-white">
        <div className="container-x">
          <p className="section-eyebrow">Library Catalogue</p>
          <h1 className="mt-3 font-display text-4xl font-700 sm:text-5xl">Find your next read</h1>
          <p className="mt-3 max-w-2xl text-mist-300">
            Search across {data.total > 0 ? data.total : "thousands of"} titles by name, author or ISBN.
          </p>
          <div className="mt-7 max-w-2xl">
            <SearchBar value={query} onChange={setQuery} onSubmit={runSearch} large />
          </div>
        </div>
      </section>

      <section className="container-x py-10">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Filters sidebar */}
          <aside
            className={`${
              showFilters ? "fixed inset-0 z-50 bg-black/40 lg:static lg:bg-transparent" : "hidden"
            } lg:block lg:w-64 lg:shrink-0`}
            onClick={(e) => e.target === e.currentTarget && setShowFilters(false)}
          >
            <div className="absolute right-0 top-0 h-full w-72 overflow-y-auto bg-white p-5 lg:static lg:h-auto lg:w-full lg:rounded-2xl lg:border lg:border-mist-300 lg:p-5 lg:shadow-card">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-display text-lg font-600 text-ink">
                  <FaFilter className="text-redcross" size={14} /> Filters
                </h3>
                <button onClick={() => setShowFilters(false)} className="lg:hidden">
                  <FaTimes className="text-ink-muted" />
                </button>
              </div>

              {/* Subject filter */}
              <div className="mb-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
                  Subject
                </p>
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setSubject("");
                      setPage(1);
                    }}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                      subject === "" ? "bg-redcross/10 text-redcross" : "text-ink-soft hover:bg-mist-200"
                    }`}
                  >
                    All Subjects
                  </button>
                  {subjects.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSubject(s.id);
                        setPage(1);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                        subject === s.id
                          ? "bg-redcross/10 text-redcross"
                          : "text-ink-soft hover:bg-mist-200"
                      }`}
                    >
                      <span className="truncate">{s.name}</span>
                      <span className="ml-2 text-xs text-ink-muted">{s.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability filter */}
              <div className="mb-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-ink-muted">
                  Availability
                </p>
                <div className="flex flex-wrap gap-2">
                  {availabilityOptions.map((o) => (
                    <button
                      key={o.value}
                      onClick={() => {
                        setAvailability(o.value);
                        setPage(1);
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        availability === o.value
                          ? "border-redcross bg-redcross text-white"
                          : "border-mist-300 text-ink-soft hover:border-redcross"
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              {hasFilters && (
                <button onClick={clearFilters} className="btn-outline w-full">
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-ink-soft">
                {loading ? "Searching…" : `${data.total} result${data.total === 1 ? "" : "s"}`}
                {subject && !loading && (
                  <span className="ml-1 text-ink-muted">
                    in {subjects.find((s) => s.id === subject)?.name}
                  </span>
                )}
              </p>
              <button
                onClick={() => setShowFilters(true)}
                className="btn-outline lg:hidden"
              >
                <FaFilter size={12} /> Filters
              </button>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="card h-72 animate-pulse">
                    <div className="h-40 rounded-t-2xl bg-mist-200" />
                    <div className="space-y-2 p-4">
                      <div className="h-4 w-3/4 rounded bg-mist-200" />
                      <div className="h-3 w-1/2 rounded bg-mist-200" />
                    </div>
                  </div>
                ))}
              </div>
            ) : data.items.length === 0 ? (
              <div className="card grid place-items-center px-6 py-20 text-center">
                <FaBookOpen className="text-mist-400" size={48} />
                <p className="mt-4 font-display text-xl font-600 text-ink">No books found</p>
                <p className="mt-1 text-sm text-ink-muted">
                  Try a different search term or clear your filters.
                </p>
                {hasFilters && (
                  <button onClick={clearFilters} className="btn-primary mt-5">
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {data.items.map((b) => (
                  <BookCard key={b.id} book={b} />
                ))}
              </div>
            )}

            {!loading && (
              <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
