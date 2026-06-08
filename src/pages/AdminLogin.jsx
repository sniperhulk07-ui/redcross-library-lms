import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { FaPlus, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/admin/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Enter both email and password.");
      return;
    }
    setLoading(true);
    const res = await login({ email, password });
    setLoading(false);
    if (res.ok) {
      toast.success("Welcome back, Admin!");
      navigate(from, { replace: true });
    } else {
      toast.error(res.message || "Login failed.");
    }
  };

  return (
    <div className="relative grid min-h-[calc(100vh-4rem)] place-items-center overflow-hidden bg-ink px-4 py-12">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div
          className="absolute -left-20 top-10 h-96 w-96 rounded-full"
          style={{ background: "radial-gradient(circle, #C1121F 0%, transparent 70%)" }}
        />
        <div
          className="absolute -right-20 bottom-10 h-96 w-96 rounded-full"
          style={{ background: "radial-gradient(circle, #C1121F 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative w-full max-w-md animate-scale-in">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-mist-300 hover:text-white"
        >
          <FaArrowLeft size={12} /> Back to site
        </Link>

        <div className="rounded-3xl border border-white/10 bg-white p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-redcross bg-white">
              <FaPlus className="text-redcross" size={22} />
            </span>
            <h1 className="mt-4 font-display text-2xl font-700 text-ink">Admin Login</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Indian Red Cross Society Library — Management Panel
            </p>
          </div>

          <div className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink-soft">Email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" size={14} />
                <input
                  type="email"
                  className="input pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ircs.org"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink-soft">Password</label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" size={14} />
                <input
                  type={show ? "text" : "password"}
                  className="input px-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-redcross"
                >
                  {show ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
            </div>

            <button onClick={handleSubmit} disabled={loading} className="btn-primary w-full">
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </div>

          {/* Demo hint */}
          <div className="mt-6 rounded-xl border border-mist-300 bg-mist-100 p-3 text-center text-xs text-ink-muted">
            <span className="font-semibold text-ink-soft">Demo credentials:</span> admin@ircs.org /
            admin123
          </div>
        </div>
      </div>
    </div>
  );
}
