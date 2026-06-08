import { FaTachometerAlt, FaBook, FaUpload, FaChartBar, FaPlus, FaSignOutAlt } from "react-icons/fa";

const items = [
  { id: "overview", label: "Overview", icon: FaTachometerAlt },
  { id: "books", label: "Manage Books", icon: FaBook },
  { id: "upload", label: "Upload XLSX", icon: FaUpload },
  { id: "analytics", label: "Analytics", icon: FaChartBar },
];

export default function Sidebar({ active, onSelect, onLogout, mobileOpen, onClose }) {
  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white">
          <FaPlus className="text-redcross" />
        </span>
        <div className="leading-tight">
          <p className="font-display text-base font-700 text-white">IRCS Library</p>
          <p className="text-[11px] uppercase tracking-widest text-white/50">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => {
              onSelect(id);
              onClose?.();
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
              active === id
                ? "bg-redcross text-white shadow-soft"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <FaSignOutAlt size={16} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 bg-ink lg:block">{content}</aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <aside className="absolute left-0 top-0 h-full w-64 animate-fade-in bg-ink">{content}</aside>
        </div>
      )}
    </>
  );
}
