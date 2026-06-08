import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaPlus, FaBars, FaTimes, FaUserShield, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/subjects", label: "Subjects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `relative px-1 py-1 text-sm font-semibold transition-colors duration-200 ${
      isActive ? "text-redcross" : "text-ink-soft hover:text-redcross"
    } after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-redcross after:transition-all after:duration-300 ${
      isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-mist-300 bg-white/85 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-redcross bg-white">
            <FaPlus className="text-redcross" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-700 text-ink">Indian Red Cross</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-redcross">
              Society Library
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <Link to="/admin/dashboard" className="btn-outline">
                <FaUserShield /> Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-ghost">
                <FaSignOutAlt /> Logout
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="btn-primary">
              <FaUserShield /> Admin Login
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="animate-fade-in border-t border-mist-300 bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive ? "bg-redcross/10 text-redcross" : "text-ink-soft hover:bg-mist-200"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-2 border-t border-mist-300 pt-3">
              {isAuthenticated ? (
                <div className="flex flex-col gap-2">
                  <Link to="/admin/dashboard" className="btn-outline" onClick={() => setOpen(false)}>
                    <FaUserShield /> Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setOpen(false);
                    }}
                    className="btn-ghost"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/admin/login"
                  className="btn-primary w-full"
                  onClick={() => setOpen(false)}
                >
                  <FaUserShield /> Admin Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
