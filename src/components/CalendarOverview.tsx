import { useState, useMemo } from "react";
import { useCalendarVerlegungen } from "../hooks/useCalendarVerlegungen";
import type { FilterOptions } from "../hooks/useFilteredSaalverlegungen";

interface CalendarOverviewProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  filter: FilterOptions;
}

const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const MONTH_NAMES = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

export default function CalendarOverview({ selectedDate, onSelectDate, filter }: CalendarOverviewProps) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);
  
  const filterOptions = useMemo(() => ({
    gerichtId: filter.gerichtId,
    status: filter.status,
    suche: filter.suche
  }), [filter.gerichtId, filter.status, filter.suche]);

  const { entries } = useCalendarVerlegungen(year, month, filterOptions);

  const firstDay = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  let startWeekday = firstDay.getDay() - 1;
  if (startWeekday < 0) startWeekday = 6;

  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  function prevMonth() {
    if (month === 1) { setMonth(12); setYear(year - 1); }
    else setMonth(month - 1);
  }

  function nextMonth() {
    if (month === 12) { setMonth(1); setYear(year + 1); }
    else setMonth(month + 1);
  }

  function dateStr(day: number) {
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  const cells: (number | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <button onClick={prevMonth} className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="text-sm font-semibold text-gray-700">
          {MONTH_NAMES[month - 1]} {year}
        </h3>
        <button onClick={nextMonth} className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px text-center text-xs">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1 font-medium text-gray-400">{d}</div>
        ))}

        {cells.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} />;

          const ds = dateStr(day);
          const count = entries.get(ds) || 0;
          const isSelected = ds === selectedDate;
          const isToday = ds === today;

          return (
            <button
              key={ds}
              type="button"
              onClick={() => onSelectDate(isSelected ? "" : ds)}
              className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm transition
                ${isSelected ? "bg-[#1e3a5f] font-semibold text-white" : ""}
                ${isToday && !isSelected ? "font-semibold text-[#1e3a5f]" : ""}
                ${!isSelected && !isToday ? "text-gray-700 hover:bg-gray-100" : ""}
                ${!isSelected ? "hover:bg-gray-100" : ""}
              `}
            >
              {day}
              {count > 0 && (
                <span className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${isSelected ? "bg-white" : "bg-[#1e3a5f]"}`} />
              )}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
          <span className="text-xs text-gray-500">
            {selectedDate.split("-").reverse().join(".")}
            {entries.get(selectedDate) ? ` — ${entries.get(selectedDate)} Einträge` : " — Keine Einträge"}
          </span>
          <button
            type="button"
            onClick={() => onSelectDate("")}
            className="text-xs text-gray-400 hover:text-gray-600"
          >
            Auswahl aufheben
          </button>
        </div>
      )}
    </div>
  );
}
