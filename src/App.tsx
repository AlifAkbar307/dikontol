import { useState, useMemo } from "react";
import { ALL_COUNTRIES, HOLIDAY_MAP } from "@/data/holidays";
import { Calendar } from "@/components/Calendar";
import { CountryFilter } from "@/components/CountryFilter";
import { DetailPanel } from "@/components/DetailPanel";
import { MonthPanel } from "@/components/MonthPanel";

export default function App() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedCountries, setSelectedCountries] = useState<Set<string>>(
    new Set(ALL_COUNTRIES.map(c => c.countryCode))
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const detailHolidays = useMemo(() => {
    if (!selectedDate) return [];
    const entries = HOLIDAY_MAP[selectedDate] ?? [];
    return entries.filter(e => selectedCountries.has(e.countryCode));
  }, [selectedDate, selectedCountries]);

  function handleMonthChange(y: number, m: number) {
    setYear(y);
    setMonth(m);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-logo">
          <span className="app-logo-icon">📅</span>
          <div>
            <div className="app-title">Holiday Calendar</div>
            <div className="app-subtitle">Global public holidays 2026</div>
          </div>
        </div>
      </header>

      <div className="app-body">
        <aside className="app-sidebar">
          <CountryFilter selected={selectedCountries} onChange={setSelectedCountries} />
        </aside>

        <main className="app-center">
          <Calendar
            year={year}
            month={month}
            onMonthChange={handleMonthChange}
            selectedCountries={selectedCountries}
            onDateClick={setSelectedDate}
          />
          <div className="cal-legend">
            <span className="legend-dot" />
            <span className="legend-label">Holiday — hover for preview, click for details</span>
          </div>
        </main>

        <aside className="app-right">
          <MonthPanel
            year={year}
            month={month}
            selectedCountries={selectedCountries}
            onDateClick={setSelectedDate}
          />
        </aside>
      </div>

      {selectedDate && (
        <DetailPanel
          date={selectedDate}
          holidays={detailHolidays}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
}
