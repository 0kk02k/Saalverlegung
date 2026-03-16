import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReputationBadge from "../components/ReputationBadge";
import BewertungForm from "../components/BewertungForm";
import BewertungenListe from "../components/BewertungenListe";
import { useAuth } from "../context/AuthContext";
import { useUserProfile } from "../hooks/useUserProfile";
import { useBewertungen } from "../hooks/useBewertungen";
import { useFilteredSaalverlegungen } from "../hooks/useFilteredSaalverlegungen";

const ROLLEN_LABELS: Record<string, string> = {
  anwalt: "Anwalt/Anwältin",
  richter: "Richter/in",
  gerichtsbeschaeftigter: "Gerichtsbeschäftigt",
  sonstige: "Sonstige",
};

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function ProfilPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { profile, loading: profileLoading, error: profileError } = useUserProfile(id);
  const { bewertungen, loading: bewertungenLoading, eigene, checkEigene, submit } = useBewertungen(id);
  const { verlegungen, loading: verlegungenLoading } = useFilteredSaalverlegungen();

  const isOwn = user?.id === id;
  const canRate = user && !isOwn;

  useEffect(() => {
    if (user && id) checkEigene(user.id);
  }, [user, id, checkEigene]);

  if (profileLoading) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <main className="mx-auto w-full max-w-3xl flex-1 p-6">
          <div className="py-12 text-center text-gray-400">Laden...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (profileError || !profile) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <main className="mx-auto w-full max-w-3xl flex-1 p-6">
          <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {profileError || "Profil nicht gefunden."}
          </div>
          <Link to="/" className="mt-4 inline-block text-sm text-[#1e3a5f] hover:underline">Zurück</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const userVerlegungen = verlegungen.filter((v) => v.autor === id);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 p-6">
        <Link to="/" className="mb-6 inline-block text-sm text-[#1e3a5f] hover:underline">← Zurück</Link>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
              {profile.rolle && (
                <p className="mt-1 text-sm text-gray-500">{ROLLEN_LABELS[profile.rolle] || profile.rolle}</p>
              )}
              {profile.kanzlei && (
                <p className="text-sm text-gray-400">{profile.kanzlei}</p>
              )}
              <p className="mt-1 text-xs text-gray-400">Mitglied seit {formatDate(profile.created)}</p>
            </div>
            <ReputationBadge score={profile.reputation_score} count={profile.bewertungen_count} size="md" />
          </div>
        </div>

        <div className="mt-6">
          <h3 className="mb-3 text-base font-semibold text-gray-700">
            Einträge ({verlegungenLoading ? "..." : userVerlegungen.length})
          </h3>
          {verlegungenLoading ? (
            <p className="text-sm text-gray-400">Laden...</p>
          ) : userVerlegungen.length === 0 ? (
            <p className="text-sm text-gray-400">Noch keine Einträge.</p>
          ) : (
            <div className="space-y-2">
              {userVerlegungen.slice(0, 10).map((v) => (
                <Link
                  key={v.id}
                  to={`/verlegung/${v.id}`}
                  className="block rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm hover:border-gray-200 hover:shadow-sm transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{v.gericht_name}</span>
                    <span className="text-xs text-gray-400">
                      {v.verhandlungsdatum ? formatDate(v.verhandlungsdatum) : "Ohne Datum"}
                    </span>
                  </div>
                  <span className="text-gray-500">Saal {v.original_saal} → {v.neuer_saal}</span>
                </Link>
              ))}
              {userVerlegungen.length > 10 && (
                <p className="text-xs text-gray-400">... und {userVerlegungen.length - 10} weitere</p>
              )}
            </div>
          )}
        </div>

        <div className="mt-8">
          <h3 className="mb-3 text-base font-semibold text-gray-700">
            Bewertungen ({bewertungen.length})
          </h3>

          {canRate && (
            <div className="mb-4 rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-2 text-sm font-medium text-gray-600">
                {eigene ? "Deine Bewertung bearbeiten" : `${profile.name} bewerten`}
              </h4>
              <BewertungForm
                onSubmit={(wert, kommentar) => submit(user.id, wert, kommentar)}
                initialWert={eigene?.wert}
                initialKommentar={eigene?.kommentar}
                isUpdate={Boolean(eigene)}
              />
            </div>
          )}

          <BewertungenListe bewertungen={bewertungen} loading={bewertungenLoading} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
