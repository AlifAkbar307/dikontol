import { useState } from "react";
import { HOLIDAY_MAP } from "@/data/holidays";
import { Tooltip } from "@/components/Tooltip";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

interface CalendarProps {
  year: number;
  month: number;
  onMonthChange: (year: number, month: number) => void;
  selectedCountries: Set<string>;
  onDateClick: (date: string) => void;
}

interface TooltipState {
  entries: { countryCode: string; country: string; name: string }[];
  mouseX: number;
  mouseY: number;
}

export function Calendar({ year, month, onMonthChange, selectedCountries, onDateClick }: CalendarProps) {
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;

  function prevMonth() {
    if (month === 0) onMonthChange(year - 1, 11);
    else onMonthChange(year, month - 1);
  }

  function nextMonth() {
    if (month === 11) onMonthChange(year + 1, 0);
    else onMonthChange(year, month + 1);
  }

  function getDateStr(day: number) {
    return `${year}-${String(month + 1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
  }

  function getFilteredHolidays(dateStr: string) {
    const entries = HOLIDAY_MAP[dateStr] ?? [];
    if (selectedCountries.size === 0) return [];
    return entries.filter(e => selectedCountries.has(e.countryCode));
  }

  const safeYear = Number.isFinite(year) ? year : new Date().getFullYear();
  const safeMonth = Number.isFinite(month) ? month : new Date().getMonth();

  const firstDay = new Date(safeYear, safeMonth, 1).getDay();
  const daysInMonth = new Date(safeYear, safeMonth + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(Math.max(0, firstDay)).fill(null),
    ...Array.from({ length: Math.max(0, daysInMonth) }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="calendar-wrapper">
      {/* Nav bar */}
      <div className="cal-nav">
        <button className="cal-nav-btn" onClick={prevMonth} aria-label="Previous month">‹</button>
        <button
          className="cal-month-btn"
          onClick={() => setShowMonthPicker(v => !v)}
          aria-expanded={showMonthPicker}
        >
          {MONTHS[month]} {year}
          <span className="cal-month-caret">{showMonthPicker ? "▲" : "▼"}</span>
        </button>
        <button className="cal-nav-btn" onClick={nextMonth} aria-label="Next month">›</button>
      </div>

      {/* Month selection view (replaces grid) */}
      {showMonthPicker ? (
        <div className="month-picker-grid">
          {MONTHS_SHORT.map((m, i) => (
            <button
              key={m}
              className={[
                "month-picker-card",
                i === month && year === now.getFullYear() ? "month-picker-card--current" : "",
                i === now.getMonth() && year === now.getFullYear() ? "month-picker-card--today" : "",
              ].filter(Boolean).join(" ")}
              onClick={() => {
                onMonthChange(year, i);
                setShowMonthPicker(false);
              }}
            >
              {m}
            </button>
          ))}
          <div className="month-picker-year-nav">
            <button onClick={() => onMonthChange(year - 1, month)}>‹ {year - 1}</button>
            <span>{year}</span>
            <button onClick={() => onMonthChange(year + 1, month)}>{year + 1} ›</button>
          </div>
        </div>
      ) : (
        /* Calendar grid */
        <div className="cal-grid-wrapper">
          <div className="cal-grid">
            {DAYS.map(d => (
              <div key={d} className="cal-day-header">{d}</div>
            ))}
            {cells.map((day, idx) => {
              if (day === null) {
                return <div key={`e-${idx}`} className="cal-cell cal-cell--empty" />;
              }
              const dateStr = getDateStr(day);
              const holidays = getFilteredHolidays(dateStr);
              const hasHoliday = holidays.length > 0;
              const isToday = dateStr === today;

              return (
                <div
                  key={dateStr}
                  className={[
                    "cal-cell",
                    hasHoliday ? "cal-cell--holiday" : "",
                    isToday ? "cal-cell--today" : "",
                  ].filter(Boolean).join(" ")}
                  onClick={() => onDateClick(dateStr)}
                  onMouseEnter={e => {
                    if (holidays.length > 0) {
                      setTooltip({ entries: holidays, mouseX: e.clientX, mouseY: e.clientY });
                    }
                  }}
                  onMouseMove={e => {
                    if (tooltip) {
                      setTooltip(t => t ? { ...t, mouseX: e.clientX, mouseY: e.clientY } : null);
                    }
                  }}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <span className={`cal-day-num${isToday ? " cal-day-num--today" : ""}`}>{day}</span>
                  {hasHoliday && <span className="cal-holiday-dot" />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tooltip && (
        <Tooltip
          entries={tooltip.entries}
          mouseX={tooltip.mouseX}
          mouseY={tooltip.mouseY}
          visible={true}
        />
      )}
    </div>
  );
}
