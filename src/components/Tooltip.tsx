import { getFlag } from "@/lib/flags";

interface TooltipEntry {
  countryCode: string;
  country: string;
  name: string;
}

interface TooltipProps {
  entries: TooltipEntry[];
  mouseX: number;
  mouseY: number;
  visible: boolean;
}

const MAX_VISIBLE = 5;
const OFFSET = 14;

export function Tooltip({ entries, mouseX, mouseY, visible }: TooltipProps) {
  if (!visible || entries.length === 0) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const tipW = 240;
  const tipH = Math.min(entries.length, MAX_VISIBLE) * 28 + 24;

  let left = mouseX + OFFSET;
  let top = mouseY + OFFSET;

  if (left + tipW > vw - 8) left = mouseX - tipW - OFFSET;
  if (top + tipH > vh - 8) top = mouseY - tipH - OFFSET;
  if (left < 8) left = 8;
  if (top < 8) top = 8;

  const shown = entries.slice(0, MAX_VISIBLE);
  const extra = entries.length - MAX_VISIBLE;

  return (
    <div
      className="cal-tooltip"
      style={{ position: "fixed", top, left, zIndex: 9999, pointerEvents: "none" }}
    >
      {shown.map((e, i) => (
        <div key={i} className="tooltip-row">
          <span className="tooltip-flag">{getFlag(e.countryCode)}</span>
          <span className="tooltip-name">{e.name}</span>
        </div>
      ))}
      {extra > 0 && (
        <div className="tooltip-more">+{extra} more</div>
      )}
    </div>
  );
}
