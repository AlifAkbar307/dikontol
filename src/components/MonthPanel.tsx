import { HOLIDAY_MAP } from "@/data/holidays";
import { getFlag } from "@/lib/flags";

interface MonthPanelProps {
  year: number;
  month: number;
  selectedCountries: Set<string>;
  onDateClick: (date: string) => void;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

interface GroupedDay {
  date: string;
  label: string;
  holidays: { countryCode: string; country: string; name: string }[];
}

export function MonthPanel({ year, month, selectedCountries, onDateClick }: MonthPanelProps) {
  const days = getDaysInMonth(year, month);
  const grouped: GroupedDay[] = [];

  for (let d = 1; d <= days; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const entries = (HOLIDAY_MAP[dateStr] ?? []).filter(e => selectedCountries.has(e.countryCode));
    if (entries.length > 0) {
      const date = new Date(year, month, d);
      const label = date.toLocaleDateString("en-GB", { day: "numeric", month: "short", weekday: "short" });
      grouped.push({ date: dateStr, label, holidays: entries });
    }
  }

  return (
    <div className="month-panel">
      <div className="month-panel-header">
        <span className="month-panel-title">This Month</span>
        <span className="month-panel-count">
          {grouped.length > 0 ? `${grouped.reduce((a, g) => a + g.holidays.length, 0)} holidays` : ""}
        </span>
      </div>
      <div className="month-panel-body">
        {grouped.length === 0 ? (
          <div className="month-panel-empty">
            <div className="month-panel-empty-icon">✓</div>
            <div>No holidays this month</div>
          </div>
        ) : (
          grouped.map(({ date, label, holidays }) => (
            <div key={date} className="month-panel-day" onClick={() => onDateClick(date)}>
              <div className="month-panel-date">{label}</div>
              <div className="month-panel-entries">
                {holidays.map((h, i) => (
                  <div key={i} className="month-panel-entry">
                    <span className="month-panel-flag">{getFlag(h.countryCode)}</span>
                    <span className="month-panel-name">{h.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
