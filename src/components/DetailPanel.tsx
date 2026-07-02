import { getFlag } from "@/lib/flags";

interface DetailEntry {
  countryCode: string;
  country: string;
  name: string;
}

interface DetailPanelProps {
  date: string | null;
  holidays: DetailEntry[];
  onClose: () => void;
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function DetailPanel({ date, holidays, onClose }: DetailPanelProps) {
  if (!date) return null;

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={e => e.stopPropagation()}>
        <div className="detail-header">
          <div>
            <div className="detail-date">{formatDate(date)}</div>
            <div className="detail-subtitle">
              {holidays.length > 0
                ? `${holidays.length} holiday${holidays.length > 1 ? "s" : ""} on this day`
                : "No holidays"}
            </div>
          </div>
          <button className="detail-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="detail-body">
          {holidays.length === 0 ? (
            <div className="detail-empty">
              <div className="detail-empty-icon">✓</div>
              <div className="detail-empty-text">No holidays.</div>
              <div className="detail-empty-sub">All countries operating normally.</div>
            </div>
          ) : (
            <div className="detail-list">
              {holidays.map((h, i) => (
                <div key={i} className="detail-item">
                  <span className="detail-flag">{getFlag(h.countryCode)}</span>
                  <div className="detail-info">
                    <span className="detail-holiday-name">{h.name}</span>
                    <span className="detail-country">{h.country}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
