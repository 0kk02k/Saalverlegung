import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ROLLEN = [
  { value: "anwalt", label: "Rechtsanwalt / Rechtsanwältin" },
  { value: "richter", label: "Richter / Richterin" },
  { value: "gerichtsbeschaeftigter", label: "Gerichtsbeschäftigte/r" },
  { value: "sonstige", label: "Sonstige" },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [rolle, setRolle] = useState("anwalt");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== passwordConfirm) {
      setError("Die Passwörter stimmen nicht überein.");
      return;
    }

    if (password.length < 8) {
      setError("Das Passwort muss mindestens 8 Zeichen lang sein.");
      return;
    }

    setSubmitting(true);
    try {
      await register(email, password, name, rolle);
      navigate("/");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Registrierung fehlgeschlagen.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#1e3a5f]">Saalverlegung Berlin</h1>
          <p className="mt-2 text-sm text-gray-500">Neues Konto erstellen</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-lg bg-white p-8 shadow">
          <h2 className="mb-6 text-xl font-semibold text-gray-800">Registrieren</h2>

          {error && (
            <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
              placeholder="Vor- und Nachname"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
              E-Mail
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
              placeholder="name@kanzlei.de"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="rolle" className="mb-1 block text-sm font-medium text-gray-700">
              Rolle
            </label>
            <select
              id="rolle"
              value={rolle}
              onChange={(e) => setRolle(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
            >
              {ROLLEN.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
              Passwort
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
              placeholder="Mindestens 8 Zeichen"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="passwordConfirm" className="mb-1 block text-sm font-medium text-gray-700">
              Passwort bestätigen
            </label>
            <input
              id="passwordConfirm"
              type="password"
              required
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
              placeholder="Passwort wiederholen"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-[#1e3a5f] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#16304f] disabled:opacity-50"
          >
            {submitting ? "Registrieren..." : "Konto erstellen"}
          </button>

          <p className="mt-4 text-center text-sm text-gray-500">
            Bereits registriert?{" "}
            <Link to="/login" className="font-medium text-[#1e3a5f] hover:underline">
              Anmelden
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
