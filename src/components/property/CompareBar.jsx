import { Link, useLocation } from "react-router-dom";
import { Scale, X, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function CompareBar() {
  const { compareIds, properties, toggleCompare, clearCompare } = useApp();
  const { pathname } = useLocation();

  if (compareIds.length === 0 || pathname === "/compare") return null;

  const selected = compareIds
    .map((id) => properties.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl bg-card border border-border rounded-xl px-4 py-3 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
            <Scale className="w-4 h-4" strokeWidth={1.8} />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            {selected.map((prop) => (
              <div
                key={prop.id}
                className="inline-flex items-center gap-1.5 pl-1.5 pr-2 py-1 bg-surface border border-border rounded-md shrink-0"
              >
                <img
                  src={prop.images?.[0]}
                  alt={prop.name}
                  className="w-5 h-5 rounded object-cover"
                />
                <span className="text-xs font-medium text-ink max-w-[110px] truncate">
                  {prop.name}
                </span>
                <button
                  type="button"
                  onClick={() => toggleCompare(prop.id)}
                  aria-label={`Remove ${prop.name}`}
                  className="text-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-3 h-3" strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-muted hover:text-ink px-2 py-1.5 cursor-pointer"
          >
            Clear
          </button>
          <Link
            to="/compare"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors"
          >
            Compare ({selected.length}/3)
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </div>
  );
}
