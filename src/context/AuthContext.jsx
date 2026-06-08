import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "ircs_admin_auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Restore session on mount
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  // Mock login — replace with a real API call against your backend.
  const login = async ({ email, password }) => {
    await new Promise((r) => setTimeout(r, 700)); // simulate network latency
    if (email === "admin@ircs.org" && password === "admin123") {
      const profile = { name: "Library Admin", email, role: "admin" };
      setUser(profile);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      return { ok: true };
    }
    return { ok: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, ready, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
