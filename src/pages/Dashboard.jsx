import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import * as Fa from "react-icons/fa";
import {
  FaBars,
  FaBook,
  FaUsers,
  FaUpload,
  FaExchangeAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaFileExcel,
  FaTimes,
} from "react-icons/fa";
import Sidebar from "../components/Sidebar.jsx";
import UploadXLSX from "../components/UploadXLSX.jsx";
import bookService from "../services/bookService.js";
import { useAuth } from "../context/AuthContext.jsx";
import { subjects as allSubjects } from "../data/mockData.js";

const emptyBook = {
  title: "",
  author: "",
  subject: "first-aid",
  isbn: "",
  publisher: "",
  year: new Date().getFullYear(),
  edition: "1st Ed.",
  totalCopies: 1,
  availableCopies: 1,
  callNumber: "",
};

/* ---------- Analytics card ---------- */
function MetricCard({ icon: Icon, label, value }) {
  return (
    <div className="card flex items-center justify-between p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
        <p className="mt-1 font-display text-3xl font-700 text-ink">{value}</p>
      </div>
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-redcross/10 text-redcross">
        <Icon size={20} />
      </span>
    </div>
  );
}

/* ---------- Book form modal ---------- */
function BookModal({ open, initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || emptyBook);
  useEffect(() => setForm(initial || emptyBook), [initial, open]);
  if (!open) return null;

  const update = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({
      ...f,
      [k]: ["year", "totalCopies", "availableCopies"].includes(k) ? Number(v) : v,
    }));
  };

  const submit = () => {
    if (!form.title.trim()) return toast.error("Title is required.");
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <div className="w-full max-w-lg animate-scale-in rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-mist-300 px-6 py-4">
          <h3 className="font-display text-lg font-600 text-ink">
            {initial ? "Edit Book" : "Add New Book"}
          </h3>
          <button onClick={onClose} className="text-ink-muted hover:text-redcross">
            <FaTimes />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Title *</label>
              <input className="input" value={form.title} onChange={update("title")} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Author</label>
              <input className="input" value={form.author} onChange={update("author")} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Subject</label>
              <select className="input" value={form.subject} onChange={update("subject")}>
                {allSubjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">ISBN</label>
              <input className="input" value={form.isbn} onChange={update("isbn")} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Publisher</label>
              <input className="input" value={form.publisher} onChange={update("publisher")} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Year</label>
              <input type="number" className="input" value={form.year} onChange={update("year")} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Call Number</label>
              <input className="input" value={form.callNumber} onChange={update("callNumber")} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Total Copies</label>
              <input
                type="number"
                min="0"
                className="input"
                value={form.totalCopies}
                onChange={update("totalCopies")}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-ink-soft">Available</label>
              <input
                type="number"
                min="0"
                className="input"
                value={form.availableCopies}
                onChange={update("availableCopies")}
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-mist-300 px-6 py-4">
          <button onClick={onClose} className="btn-ghost">
            Cancel
          </button>
          <button onClick={submit} className="btn-primary">
            {initial ? "Save Changes" : "Add Book"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState([]);
  const [uploads, setUploads] = useState([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ open: false, book: null });

  const { logout } = useAuth();
  const navigate = useNavigate();

  const loadBooks = async () => {
    const res = await bookService.getBooks({ page: 1, pageSize: 100 });
    setBooks(res.items);
  };

  useEffect(() => {
    loadBooks();
    bookService.getStats().then(setStats);
    bookService.getRecentUploads().then(setUploads);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const filtered = useMemo(() => {
    if (!search) return books;
    const q = search.toLowerCase();
    return books.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  }, [books, search]);

  const saveBook = async (form) => {
    if (modal.book) {
      await bookService.updateBook(modal.book.id, form);
      toast.success("Book updated.");
    } else {
      await bookService.addBook({
        ...form,
        coverColor: "#C1121F",
        rating: "4.0",
        addedOn: new Date().toISOString().slice(0, 10),
      });
      toast.success("Book added.");
    }
    setModal({ open: false, book: null });
    loadBooks();
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book? This cannot be undone.")) return;
    await bookService.deleteBook(id);
    toast.success("Book deleted.");
    loadBooks();
  };

  const totalBooks = books.length;
  const available = books.filter((b) => b.availableCopies > 0).length;
  const checkedOut = totalBooks - available;

  return (
    <div className="flex min-h-screen bg-mist-200">
      <Sidebar
        active={active}
        onSelect={setActive}
        onLogout={handleLogout}
        mobileOpen={mobileNav}
        onClose={() => setMobileNav(false)}
      />

      <main className="flex-1 overflow-x-hidden">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-mist-300 bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNav(true)}
              className="grid h-10 w-10 place-items-center rounded-lg text-ink lg:hidden"
            >
              <FaBars />
            </button>
            <h1 className="font-display text-xl font-700 capitalize text-ink">
              {active === "books" ? "Manage Books" : active === "upload" ? "Bulk Upload" : active}
            </h1>
          </div>
          <span className="hidden items-center gap-2 rounded-full bg-redcross/10 px-3 py-1.5 text-xs font-semibold text-redcross sm:flex">
            <FaPlus size={10} /> Library Admin
          </span>
        </header>

        <div className="p-4 sm:p-8">
          {/* ===== OVERVIEW ===== */}
          {active === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard icon={FaBook} label="Total Books" value={totalBooks} />
                <MetricCard icon={FaExchangeAlt} label="Available" value={available} />
                <MetricCard icon={FaUsers} label="Checked Out" value={checkedOut} />
                <MetricCard icon={FaUpload} label="Recent Uploads" value={uploads.length} />
              </div>

              {/* Subject distribution */}
              <div className="card p-6">
                <h3 className="font-display text-lg font-600 text-ink">Collection by Subject</h3>
                <div className="mt-5 space-y-3">
                  {allSubjects.map((s) => {
                    const max = Math.max(...allSubjects.map((x) => x.count));
                    const pct = Math.round((s.count / max) * 100);
                    return (
                      <div key={s.id} className="flex items-center gap-3">
                        <span className="w-44 shrink-0 truncate text-sm text-ink-soft">{s.name}</span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-mist-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-redcross-400 to-redcross"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-10 shrink-0 text-right text-sm font-semibold text-ink">
                          {s.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent uploads */}
              <div className="card overflow-hidden">
                <div className="border-b border-mist-300 px-6 py-4">
                  <h3 className="font-display text-lg font-600 text-ink">Recent Uploads</h3>
                </div>
                <div className="divide-y divide-mist-300">
                  {uploads.map((u) => (
                    <div key={u.id} className="flex items-center gap-4 px-6 py-3.5">
                      <FaFileExcel className="shrink-0 text-green-600" size={20} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">{u.file}</p>
                        <p className="text-xs text-ink-muted">
                          {u.records} records · {u.by}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-ink-muted">{u.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===== MANAGE BOOKS ===== */}
          {active === "books" && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative max-w-sm flex-1">
                  <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" size={13} />
                  <input
                    className="input pl-10"
                    placeholder="Search books…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <button onClick={() => setModal({ open: true, book: null })} className="btn-primary">
                  <FaPlus size={12} /> Add Book
                </button>
              </div>

              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-mist-100 text-xs uppercase tracking-wide text-ink-muted">
                      <tr>
                        <th className="px-5 py-3">Title</th>
                        <th className="px-5 py-3">Author</th>
                        <th className="px-5 py-3">Subject</th>
                        <th className="px-5 py-3">Copies</th>
                        <th className="px-5 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-mist-300">
                      {filtered.map((b) => (
                        <tr key={b.id} className="hover:bg-mist-100">
                          <td className="max-w-[220px] truncate px-5 py-3 font-medium text-ink">
                            {b.title}
                          </td>
                          <td className="px-5 py-3 text-ink-soft">{b.author}</td>
                          <td className="px-5 py-3 text-ink-soft">
                            {allSubjects.find((s) => s.id === b.subject)?.name || b.subject}
                          </td>
                          <td className="px-5 py-3 text-ink-soft">
                            {b.availableCopies}/{b.totalCopies}
                          </td>
                          <td className="px-5 py-3">
                            <span
                              className={`badge ${
                                b.availableCopies > 0
                                  ? "bg-green-100 text-green-700"
                                  : "bg-redcross/10 text-redcross"
                              }`}
                            >
                              {b.availableCopies > 0 ? "Available" : "Out"}
                            </span>
                          </td>
                          <td className="px-5 py-3">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setModal({ open: true, book: b })}
                                className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft hover:bg-redcross/10 hover:text-redcross"
                                aria-label="Edit"
                              >
                                <FaEdit size={13} />
                              </button>
                              <button
                                onClick={() => deleteBook(b.id)}
                                className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft hover:bg-redcross/10 hover:text-redcross"
                                aria-label="Delete"
                              >
                                <FaTrash size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filtered.length === 0 && (
                    <p className="px-5 py-10 text-center text-sm text-ink-muted">No books found.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===== UPLOAD ===== */}
          {active === "upload" && (
            <div className="max-w-3xl space-y-5">
              <div className="card p-6">
                <h3 className="font-display text-lg font-600 text-ink">Bulk Import via Excel</h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Upload an .xlsx/.csv file to add multiple books at once. Each row becomes a catalogue entry.
                </p>
              </div>
              <UploadXLSX
                onImported={(count, file) => {
                  setUploads((u) => [
                    {
                      id: Date.now(),
                      file: file || "import.xlsx",
                      records: count,
                      date: new Date().toISOString().slice(0, 10),
                      by: "Library Admin",
                    },
                    ...u,
                  ]);
                  loadBooks();
                }}
              />
            </div>
          )}

          {/* ===== ANALYTICS ===== */}
          {active === "analytics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((s) => {
                  const Icon = Fa[s.icon] || Fa.FaChartBar;
                  return (
                    <MetricCard
                      key={s.id}
                      icon={Icon}
                      label={s.label}
                      value={`${s.value.toLocaleString("en-IN")}${s.suffix}`}
                    />
                  );
                })}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="card p-6">
                  <h3 className="font-display text-lg font-600 text-ink">Availability Split</h3>
                  <div className="mt-6 flex items-center justify-center gap-8">
                    {[
                      { label: "Available", value: available, color: "#16a34a" },
                      { label: "Checked out", value: checkedOut, color: "#C1121F" },
                    ].map((d) => {
                      const total = totalBooks || 1;
                      const pct = Math.round((d.value / total) * 100);
                      return (
                        <div key={d.label} className="text-center">
                          <div
                            className="mx-auto grid h-24 w-24 place-items-center rounded-full"
                            style={{
                              background: `conic-gradient(${d.color} ${pct}%, #E4E4E7 0)`,
                            }}
                          >
                            <span className="grid h-16 w-16 place-items-center rounded-full bg-white font-display text-lg font-700 text-ink">
                              {pct}%
                            </span>
                          </div>
                          <p className="mt-3 text-sm font-semibold text-ink-soft">{d.label}</p>
                          <p className="text-xs text-ink-muted">{d.value} books</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="card p-6">
                  <h3 className="font-display text-lg font-600 text-ink">Top Subjects</h3>
                  <div className="mt-5 space-y-3">
                    {[...allSubjects]
                      .sort((a, b) => b.count - a.count)
                      .slice(0, 5)
                      .map((s, i) => (
                        <div key={s.id} className="flex items-center gap-3">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-redcross/10 text-xs font-bold text-redcross">
                            {i + 1}
                          </span>
                          <span className="flex-1 truncate text-sm text-ink-soft">{s.name}</span>
                          <span className="text-sm font-semibold text-ink">{s.count}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <BookModal
        open={modal.open}
        initial={modal.book}
        onClose={() => setModal({ open: false, book: null })}
        onSave={saveBook}
      />
    </div>
  );
}
