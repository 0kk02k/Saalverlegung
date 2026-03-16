import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SaalverlegungCard from "../components/SaalverlegungCard";
import FilterBar from "../components/FilterBar";
import CalendarOverview from "../components/CalendarOverview";
import Toast from "../components/ui/Toast";
import { useFilteredSaalverlegungen } from "../hooks/useFilteredSaalverlegungen";
import { useRealtimeSaalverlegungen, type RealtimeEvent } from "../hooks/useRealtimeSaalverlegungen";

export default function DashboardPage() {
  const { verlegungen, loading, error, filter, updateFilter, resetFilter, reload } = useFilteredSaalverlegungen();
  const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: "info" | "success" | "warning" }>>([]);

  const handleRealtime = useCallback((event: RealtimeEvent) => {
    const id = Date.now();
    const name = event.record.gericht_name || "Saalverlegung";
    const messages: Record<string, string> = {
      create: `Neue Verlegung: ${name}`,
      update: `Aktualisiert: ${name}`,
      delete: `Gelöscht: ${name}`,
    };
    const types: Record<string, "success" | "info" | "warning"> = {
      create: "success",
      update: "info",
      delete: "warning",
    };
    setToasts((prev) => [...prev, { id, message: messages[event.action], type: types[event.action] }]);
    reload();
  }, [reload]);

  useRealtimeSaalverlegungen(handleRealtime);

  function removeToast(id: number) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  function handleCalendarSelect(date: string) {
    if (date) {
      updateFilter({ datumVon: date, datumBis: date });
    } else {
      updateFilter({ datumVon: "", datumBis: "" });
    }
  }

  const calendarSelectedDate = filter.datumVon === filter.datumBis ? filter.datumVon : "";

  const mitDatum = verlegungen.filter((v) => v.verhandlungsdatum);
  const ohneDatum = verlegungen.filter((v) => !v.verhandlungsdatum);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Aktuelle Saalverlegungen</h2>
          <Link
            to="/neu"
            className="rounded bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#16304f]"
          >
            + Neue Verlegung
          </Link>
        </div>

        <FilterBar filter={filter} onChange={updateFilter} onReset={resetFilter} />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
          <div className="lg:col-span-2 space-y-4">
            {error && (
              <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {loading ? (
              <div className="py-12 text-center text-gray-400">Laden...</div>
            ) : verlegungen.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
                <p className="text-gray-400">Keine Saalverlegungen gefunden.</p>
                <Link
                  to="/neu"
                  className="mt-3 inline-block text-sm font-medium text-[#1e3a5f] hover:underline"
                >
                  Erste Saalverlegung eintragen
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {mitDatum.map((v) => (
                    <SaalverlegungCard key={v.id} verlegung={v} />
                  ))}
                </div>

                {ohneDatum.length > 0 && (
                  <>
                    {mitDatum.length > 0 && (
                      <div className="my-6 flex items-center gap-3">
                        <div className="h-px flex-1 bg-gray-200" />
                        <span className="text-xs text-gray-400">Ohne Datum</span>
                        <div className="h-px flex-1 bg-gray-200" />
                      </div>
                    )}
                    <div className="space-y-4">
                      {ohneDatum.map((v) => (
                        <SaalverlegungCard key={v.id} verlegung={v} />
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          <div className="lg:col-span-1 sticky top-6">
            <CalendarOverview selectedDate={calendarSelectedDate} onSelectDate={handleCalendarSelect} filter={filter} />
          </div>
        </div>
      </main>
      <Footer />

      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  );
  }
