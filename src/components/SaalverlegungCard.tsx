import { Link } from "react-router-dom";
import type { Saalverlegung } from "../hooks/useSaalverlegungen";
import ReputationBadge from "./ReputationBadge";

interface SaalverlegungCardProps {
  verlegung: Saalverlegung;
}

const STATUS_STYLES: Record<string, string> = {
  aktiv: "border-green-200 bg-green-50 text-green-700",
  aufgehoben: "border-gray-200 bg-gray-50 text-gray-500",
  abgelaufen: "border-red-200 bg-red-50 text-red-600",
};

const STATUS_LABELS: Record<string, string> = {
  aktiv: "Aktiv",
  aufgehoben: "Aufgehoben",
  abgelaufen: "Abgelaufen",
};

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  return `${d}.${m}.${y}`;
}

export default function SaalverlegungCard({ verlegung }: SaalverlegungCardProps) {
  const statusStyle = STATUS_STYLES[verlegung.status] ?? STATUS_STYLES.aktiv;
  const statusLabel = STATUS_LABELS[verlegung.status] ?? verlegung.status;

  return (
    <Link to={`/verlegung/${verlegung.id}`} className="flex flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md h-full">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[#1e3a5f]">{verlegung.gericht_name}</h3>
          {verlegung.aktenzeichen && (
            <div className="mt-1.5 inline-block rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
              Az. {verlegung.aktenzeichen}
            </div>
          )}
        </div>
        {verlegung.verhandlungsdatum && (
          <div className="shrink-0 text-right text-sm font-medium text-gray-700 bg-slate-50 border border-slate-100 rounded px-2.5 py-1">
            {formatDate(verlegung.verhandlungsdatum)}
            {verlegung.verhandlungszeit && (
              <span className="block text-xs text-gray-500 font-normal mt-0.5">{verlegung.verhandlungszeit} Uhr</span>
            )}
          </div>
        )}
      </div>

      <div className="mb-4 flex items-center gap-2 text-sm">
        <div className="flex-1 rounded-md border border-gray-300 bg-gray-100 px-2 py-1.5 text-center shadow-sm">
          <div className="text-[10px] uppercase tracking-wider text-gray-500 font-medium leading-tight">Bisher</div>
          <div className="font-bold text-gray-800 text-lg leading-tight">{verlegung.original_saal}</div>
        </div>
        <svg className="h-5 w-5 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
        <div className="flex-1 rounded-md border border-blue-200 bg-blue-100/50 px-2 py-1.5 text-center shadow-sm">
          <div className="text-[10px] uppercase tracking-wider text-blue-700/80 font-medium leading-tight">Neu</div>
          <div className="font-bold text-[#1e3a5f] text-lg leading-tight">{verlegung.neuer_saal}</div>
        </div>
      </div>

      {verlegung.grund && (
        <div className="mb-4 rounded bg-amber-50/50 px-3 py-2 text-xs text-gray-600 border border-amber-100/50">
          <span className="font-medium text-amber-700/70 mr-1">Grund:</span> {verlegung.grund}
        </div>
      )}

      <div className="mt-auto pt-2 flex items-end justify-between gap-3 border-t border-gray-50">
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs text-gray-400">von</span>
          <div
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = `/profil/${verlegung.autor}`; }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
              {verlegung.expand?.autor?.name ?? "Unbekannt"}
            </span>
            {verlegung.expand?.autor && (
              <ReputationBadge 
                score={verlegung.expand.autor.reputation_score ?? 0} 
                count={verlegung.expand.autor.bewertungen_count ?? 0} 
              />
            )}
          </div>
        </div>

        <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium shadow-sm ${statusStyle}`}>
          {statusLabel}
        </span>
      </div>
    </Link>
  );
}
