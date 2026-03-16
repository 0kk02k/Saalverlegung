import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav className="bg-[#1e3a5f] shadow-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4" />
          </svg>
          <div>
            <span className="hidden text-lg font-bold tracking-tight sm:inline">Saalverlegung Berlin</span>
            <span className="text-lg font-bold tracking-tight sm:hidden">SV Berlin</span>
          </div>
        </Link>

        {user && (
          <>
            <div className="hidden items-center gap-4 md:flex">
              <Link to="/meine-eintraege" className="text-sm text-white/70 hover:text-white transition">
                Meine Einträge
              </Link>
              <Link to={`/profil/${user.id}`} className="text-sm text-white/70 hover:text-white transition">
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded border border-white/20 px-3 py-1.5 text-sm text-white/80 hover:border-white/40 hover:bg-white/10 hover:text-white transition"
              >
                Abmelden
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded p-1.5 text-white/80 hover:bg-white/10 md:hidden"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </>
        )}
      </div>

      {user && menuOpen && (
        <div className="border-t border-white/10 px-6 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            <Link to="/meine-eintraege" onClick={() => setMenuOpen(false)} className="text-sm text-white/70 hover:text-white">
              Meine Einträge
            </Link>
            <Link to={`/profil/${user.id}`} onClick={() => setMenuOpen(false)} className="text-sm text-white/70 hover:text-white">
              Mein Profil
            </Link>
            <button
              onClick={handleLogout}
              className="w-fit text-sm text-white/70 hover:text-white"
            >
              Abmelden
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
