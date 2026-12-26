import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, Zap, Building2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { PROPERTY_TYPES } from "../data/seedData";
import PropertyCard from "../components/property/PropertyCard";
import Pagination from "../components/ui/Pagination";
import EmptyState from "../components/ui/EmptyState";
import { formatCurrency } from "../utils/formatters";

const PAGE_SIZE = 6;

export default function PropertiesPage() {
  const { properties } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [type, setType] = useState(searchParams.get("type") || "all");
  const [region, setRegion] = useState("all");
  const [maxPrice, setMaxPrice] = useState(700);
  const [minGuests, setMinGuests] = useState(1);
  const [instantOnly, setInstantOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [query, type, region, maxPrice, minGuests, instantOnly, sortBy]);

  const activeProperties = useMemo(
    () => properties.filter((p) => p.status === "active"),
    [properties]
  );

  const regions = useMemo(() => {
    const set = new Set(activeProperties.map((p) => p.region).filter(Boolean));
    return Array.from(set);
  }, [activeProperties]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = activeProperties.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.city} ${p.country} ${p.tagline} ${p.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (type !== "all" && p.type !== type) return false;
      if (region !== "all" && p.region !== region) return false;
      if (p.pricePerNight > maxPrice) return false;
      if (p.maxGuests < minGuests) return false;
      if (instantOnly && !p.instantBook) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [activeProperties, query, type, region, maxPrice, minGuests, instantOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasActiveFilters =
    query.trim() !== "" ||
    type !== "all" ||
    region !== "all" ||
    maxPrice < 700 ||
    minGuests > 1 ||
    instantOnly;

  const resetFilters = () => {
    setQuery("");
    setType("all");
    setRegion("all");
    setMaxPrice(700);
    setMinGuests(1);
    setInstantOnly(false);
    setSortBy("featured");
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Residence Archive
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            All curated stays
          </h1>
          <p className="text-sm text-muted mt-1">
            Showing{" "}
            <span className="font-mono text-ink font-medium tabular-nums">
              {filtered.length}
            </span>{" "}
            of {activeProperties.length} verified residences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2"
              strokeWidth={1.8}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, country, name..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort residences"
            className="px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
              showFilters || hasActiveFilters
                ? "bg-accent-soft text-accent border-accent/40"
                : "bg-card text-ink border-border hover:bg-surface"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.8} />
            Filters
          </button>
        </div>
      </div>

      {/* Type Quick Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setType("all")}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              type === "all"
                ? "bg-accent text-accent-fg border-accent"
                : "bg-card text-muted border-border hover:text-ink"
            }`}
          >
            All Types
          </button>
          {PROPERTY_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setType(t.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                type === t.value
                  ? "bg-accent text-accent-fg border-accent"
                  : "bg-card text-muted border-border hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-ink cursor-pointer"
          >
            <X className="w-3.5 h-3.5" strokeWidth={2} />
            Reset all filters
          </button>
        )}
      </div>

      {/* Expandable Filter Panel */}
      {showFilters && (
        <div className="p-5 bg-surface border border-border rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-muted mb-2">
              Region
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="all">All regions</option>
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Max Nightly Rate
              </label>
              <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                {formatCurrency(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min={200}
              max={700}
              step={20}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[var(--accent)] cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-muted mb-2">
              Minimum Guests
            </label>
            <select
              value={minGuests}
              onChange={(e) => setMinGuests(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              {[1, 2, 4, 6, 8].map((n) => (
                <option key={n} value={n}>
                  {n}+ guests
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <label className="w-full flex items-center justify-between px-3.5 py-2.5 bg-card border border-border rounded-lg cursor-pointer">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-ink">
                <Zap className="w-3.5 h-3.5 text-accent" strokeWidth={2} />
                Instant Book only
              </span>
              <input
                type="checkbox"
                checked={instantOnly}
                onChange={(e) => setInstantOnly(e.target.checked)}
                className="accent-[var(--accent)] w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {paginated.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No residences match these filters"
          description="Try widening your price ceiling, switching regions, or clearing your search query."
          action={
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(nextPage) => {
              setPage(nextPage);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </>
      )}
    </div>
  );
}
