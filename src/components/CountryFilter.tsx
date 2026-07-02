import { ALL_COUNTRIES } from "@/data/holidays";
import { getFlag } from "@/lib/flags";

interface CountryFilterProps {
  selected: Set<string>;
  onChange: (selected: Set<string>) => void;
}

export function CountryFilter({ selected, onChange }: CountryFilterProps) {
  const allSelected = selected.size === ALL_COUNTRIES.length;

  function toggle(code: string) {
    const next = new Set(selected);
    if (next.has(code)) next.delete(code);
    else next.add(code);
    onChange(next);
  }

  function toggleAll() {
    if (allSelected) onChange(new Set());
    else onChange(new Set(ALL_COUNTRIES.map(c => c.countryCode)));
  }

  return (
    <div className="country-filter">
      <div className="filter-header">
        <span className="filter-title">Filter Countries</span>
        <button className="toggle-all-btn" onClick={toggleAll}>
          {allSelected ? "Deselect All" : "Select All"}
        </button>
      </div>
      <div className="country-list">
        {ALL_COUNTRIES.map(({ countryCode, country }) => (
          <label key={countryCode} className="country-item">
            <input
              type="checkbox"
              checked={selected.has(countryCode)}
              onChange={() => toggle(countryCode)}
            />
            <span className="country-flag">{getFlag(countryCode)}</span>
            <span className="country-name">{country}</span>
            <span className="country-code">{countryCode}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
