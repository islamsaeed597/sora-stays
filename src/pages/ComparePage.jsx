import { Link } from "react-router-dom";
import { Scale, Check, Minus, X, Star, Plus, ArrowUpRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { formatCurrency } from "../utils/formatters";
import EmptyState from "../components/ui/EmptyState";

export default function ComparePage() {
  const { compareIds, properties, toggleCompare, clearCompare } = useApp();

  const selected = compareIds
    .map((id) => properties.find((p) => p.id === id))
    .filter(Boolean);

  const availableToAdd = properties
    .filter((p) => p.status === "active" && !compareIds.includes(p.id))
    .slice(0, 6);

  const allAmenities = Array.from(
    new Set(selected.flatMap((p) => p.amenities || []))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="pb-6 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Side-by-Side Matrix
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Compare residences
          </h1>
          <p className="text-sm text-muted mt-1">
            Evaluate up to 3 properties across nightly rates, space, ratings, and amenities.
          </p>
        </div>

        {selected.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs font-mono text-muted hover:text-ink underline underline-offset-4 cursor-pointer self-start sm:self-end"
          >
            Clear all ({selected.length})
          </button>
        )}
      </div>

      {selected.length === 0 ? (
        <EmptyState
          icon={Scale}
          title="No residences selected for comparison"
          description="Select up to 3 stays using the scale icon on any residence card, or pick from the quick suggestions below."
          action={
            <Link
              to="/properties"
              className="px-4 py-2 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors"
            >
              Browse Residences
            </Link>
          }
        />
      ) : (
        <div className="overflow-x-auto bg-card border border-border rounded-xl">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 w-48 text-[11px] font-mono uppercase tracking-wider text-muted align-bottom">
                  Specification
                </th>
                {selected.map((prop) => (
                  <th key={prop.id} className="p-4 align-top border-l border-border">
                    <div className="space-y-3">
                      <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-border bg-surface">
                        <img
                          src={prop.images?.[0]}
                          alt={prop.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => toggleCompare(prop.id)}
                          aria-label={`Remove ${prop.name}`}
                          className="absolute top-2 right-2 w-7 h-7 rounded-md bg-card/95 border border-border text-ink flex items-center justify-center hover:border-danger hover:text-danger cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" strokeWidth={2} />
                        </button>
                      </div>
                      <div>
                        <p className="text-[11px] font-mono text-muted">
                          {prop.city}, {prop.country}
                        </p>
                        <Link
                          to={`/properties/${prop.id}`}
                          className="font-display text-base font-semibold text-ink hover:text-accent inline-flex items-center gap-1 mt-0.5"
                        >
                          {prop.name}
                          <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                        </Link>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              <tr>
                <td className="p-4 text-xs font-mono uppercase text-muted bg-surface/50">
                  Nightly Rate
                </td>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-border font-mono font-semibold tabular-nums">
                    {formatCurrency(prop.pricePerNight)} <span className="text-xs font-normal text-muted">/ night</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-mono uppercase text-muted bg-surface/50">
                  Cleaning Fee
                </td>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-border font-mono tabular-nums text-muted">
                    {formatCurrency(prop.cleaningFee || 80)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-mono uppercase text-muted bg-surface/50">
                  Guest Rating
                </td>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-border">
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-ink tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                      {Number(prop.rating).toFixed(2)}
                    </span>
                    <span className="text-xs text-muted ml-1.5">({prop.reviewCount})</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-mono uppercase text-muted bg-surface/50">
                  Capacity &amp; Layout
                </td>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-border text-xs font-mono text-ink">
                    {prop.bedrooms} bd · {prop.bathrooms} ba · {prop.maxGuests} guests
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-mono uppercase text-muted bg-surface/50">
                  Interior Area
                </td>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-border font-mono text-xs tabular-nums">
                    {prop.areaSqm || 180} m²
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 text-xs font-mono uppercase text-muted bg-surface/50">
                  Booking Mode
                </td>
                {selected.map((prop) => (
                  <td key={prop.id} className="p-4 border-l border-border text-xs">
                    {prop.instantBook ? (
                      <span className="text-accent font-semibold">Instant Book</span>
                    ) : (
                      <span className="text-muted">Host Approval</span>
                    )}
                  </td>
                ))}
              </tr>
              {allAmenities.map((amenity) => (
                <tr key={amenity}>
                  <td className="p-3.5 text-xs text-muted bg-surface/50">{amenity}</td>
                  {selected.map((prop) => {
                    const has = (prop.amenities || []).includes(amenity);
                    return (
                      <td key={prop.id} className="p-3.5 border-l border-border">
                        {has ? (
                          <Check className="w-4 h-4 text-accent" strokeWidth={2.2} />
                        ) : (
                          <Minus className="w-4 h-4 text-border" strokeWidth={2} />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Quick Add Strip */}
      {selected.length < 3 && (
        <section className="space-y-4 pt-4">
          <h2 className="font-display text-lg font-semibold text-ink">
            Quick add to comparison ({selected.length}/3)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {availableToAdd.map((prop) => (
              <div
                key={prop.id}
                className="p-3 bg-card border border-border rounded-xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={prop.images?.[0]}
                    alt={prop.name}
                    className="w-12 h-12 rounded-lg object-cover border border-border shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-ink truncate">
                      {prop.name}
                    </div>
                    <div className="text-xs font-mono text-muted">
                      {prop.city} · {formatCurrency(prop.pricePerNight)}/nt
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCompare(prop.id)}
                  className="w-8 h-8 rounded-lg border border-border bg-surface text-ink hover:border-accent hover:text-accent flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
