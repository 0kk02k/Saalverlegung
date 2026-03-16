import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SaalverlegungForm from "../components/SaalverlegungForm";
import { useAuth } from "../context/AuthContext";
import pb from "../lib/pocketbase";
import type { Saalverlegung, SaalverlegungInput } from "../hooks/useSaalverlegungen";

export default function SaalverlegungErstellenPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [existing, setExisting] = useState<Saalverlegung | null>(null);
  const [loadingExisting, setLoadingExisting] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoadingExisting(true);
    pb.collection("saalverlegung")
      .getOne<Saalverlegung>(id, { requestKey: null })
      .then(setExisting)
      .catch(() => navigate("/"))
      .finally(() => setLoadingExisting(false));
  }, [id, navigate]);

  async function handleSubmit(data: {
    gericht_name: string;
    gericht_id: string;
    aktenzeichen: string;
    original_saal: string;
    neuer_saal: string;
    verhandlungsdatum: string;
    verhandlungszeit: string;
    grund: string;
  }) {
    if (!user) return;
    setSubmitting(true);
    try {
      if (isEdit && id) {
        await pb.collection("saalverlegung").update(id, data);
        navigate(`/verlegung/${id}`);
      } else {
        const input: SaalverlegungInput = {
          ...data,
          autor: user.id,
          status: "aktiv",
        };
        await pb.collection("saalverlegung").create(input);
        navigate("/");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingExisting) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <main className="mx-auto w-full max-w-2xl flex-1 p-6">
          <div className="py-12 text-center text-gray-400">Laden...</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-2xl flex-1 p-6">
        <h2 className="mb-6 text-lg font-semibold text-gray-800">
          {isEdit ? "Saalverlegung bearbeiten" : "Neue Saalverlegung eintragen"}
        </h2>
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <SaalverlegungForm
            onSubmit={handleSubmit}
            submitting={submitting}
            defaultValues={existing ? {
              gericht_id: existing.gericht_id,
              gericht_name: existing.gericht_name,
              aktenzeichen: existing.aktenzeichen,
              original_saal: existing.original_saal,
              neuer_saal: existing.neuer_saal,
              verhandlungsdatum: existing.verhandlungsdatum,
              verhandlungszeit: existing.verhandlungszeit,
              grund: existing.grund,
            } : undefined}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
