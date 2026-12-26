import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Compass,
  Clock,
  MapPin,
  LayoutDashboard,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { FEATURED_DESTINATIONS, PROPERTY_TYPES } from "../data/seedData";
import PropertyCard from "../components/property/PropertyCard";

export default function HomePage() {
  const { properties, switchRole } = useApp();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [featuredFilter, setFeaturedFilter] = useState("all");

  const activeProperties = useMemo(
    () => properties.filter((p) => p.status === "active"),
    [properties]
  );

  const featuredList = useMemo(() => {
    const base =
      featuredFilter === "all"
        ? activeProperties.filter((p) => p.featured)
        : activeProperties.filter((p) => p.type === featuredFilter);
    return (base.length > 0 ? base : activeProperties).slice(0, 6);
  }, [activeProperties, featuredFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedType !== "all") params.set("type", selectedType);
    navigate(`/properties${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3 py-1 text-[11px] font-mono uppercase tracking-widest font-medium rounded-md bg-accent-soft text-accent">
                Curated Collection · {activeProperties.length} Architectural Stays
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink leading-[1.08] tracking-tight">
                Serene homes by sea, mountain, and city.
              </h1>

              <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
                Every residence in the SORA archive is vetted for natural light,
                honest materials, and quiet hospitality — with transparent nightly
                pricing and instant booking.
              </p>

              {/* Inline Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="p-2 bg-card border border-border rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-2xl"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3 py-2">
                  <Search className="w-4 h-4 text-muted shrink-0" strokeWidth={1.8} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tuscany, Kyoto, Verbier, New York..."
                    className="w-full text-sm bg-transparent text-ink focus:outline-none"
                  />
                </div>
                <div className="hidden sm:block w-px h-7 bg-border" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  aria-label="Property type"
                  className="px-3 py-2 text-sm bg-transparent text-ink focus:outline-none cursor-pointer"
                >
                  <option value="all">All types</option>
                  {PROPERTY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer shrink-0"
                >
                  Search
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </button>
              </form>

              {/* Editorial Metrics */}
              <div className="pt-4 grid grid-cols-3 gap-6 max-w-md border-t border-border">
                <div>
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                    {activeProperties.length}
                  </div>
                  <div className="text-xs text-muted mt-0.5">Verified Homes</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                    4.94
                  </div>
                  <div className="text-xs text-muted mt-0.5">Average Rating</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                    11
                  </div>
                  <div className="text-xs text-muted mt-0.5">Countries</div>
                </div>
              </div>
            </div>

            {/* Framed Architectural Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <Link to="/properties/prop-01" className="block relative aspect-[4/4.3] overflow-hidden group">
                  <img
                    src="https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Villa Val d'Orcia in Tuscany"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-4 flex items-center justify-between gap-4 border-t border-border">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                      Featured Residence · 01
                    </div>
                    <div className="font-display text-base font-semibold text-ink mt-0.5">
                      Villa Val d&apos;Orcia, Tuscany
                    </div>
                  </div>
                  <Link
                    to="/properties/prop-01"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-surface text-xs font-mono font-medium text-ink hover:border-accent transition-colors shrink-0"
                  >
                    $460/nt
                    <ArrowUpRight className="w-3.5 h-3.5 text-accent" strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
              Destinations
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-1">
              Explore by geography
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            View full archive
            <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_DESTINATIONS.map((dest) => {
            const count = activeProperties.filter(
              (p) =>
                p.city.toLowerCase().includes(dest.city.toLowerCase()) ||
                p.country.toLowerCase() === dest.country.toLowerCase()
            ).length;
            return (
              <Link
                key={dest.city}
                to={`/properties?q=${encodeURIComponent(dest.city)}`}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:border-accent/60 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface border-b border-border">
                  <img
                    src={dest.image}
                    alt={dest.city}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                      {dest.city}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">{dest.caption}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted shrink-0 pt-1">
                    <MapPin className="w-3 h-3 text-accent" strokeWidth={1.8} />
                    {count}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Residences with Category Filter */}
      <section className="border-t border-border bg-surface/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
                Selected Portfolio
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-1">
                Featured residences
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { value: "all", label: "Featured" },
                { value: "villa", label: "Villas" },
                { value: "chalet", label: "Chalets" },
                { value: "loft", label: "Lofts" },
                { value: "cabin", label: "Cabins" },
              ].map((tab) => {
                const active = featuredFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setFeaturedFilter(tab.value)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? "bg-accent text-accent-fg border-accent"
                        : "bg-card text-muted border-border hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredList.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-sm font-semibold text-ink hover:border-accent transition-colors"
            >
              Browse all {activeProperties.length} residences
              <ArrowRight className="w-4 h-4 text-accent" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Standards Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Compass,
              title: "Architecturally Vetted",
              body: "Fewer than 4% of submitted properties join SORA. Each home is inspected in person for light, acoustics, and material craft.",
            },
            {
              icon: ShieldCheck,
              title: "Transparent Pricing",
              body: "No hidden surprise surcharges. Nightly rates, preparation fees, and concierge service are itemized before you confirm.",
            },
            {
              icon: Clock,
              title: "Dedicated Concierge",
              body: "Private airport transfers, local studio guides, and flexible check-in coordinated directly with each host.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 bg-card border border-border rounded-xl space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Admin / Host Operations Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="p-8 sm:p-10 bg-surface border border-border rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
              Host &amp; Operations Suite
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              Manage listings, reservations, and revenue in real time.
            </h2>
            <p className="text-sm text-muted">
              Explore the integrated Admin Console to add or edit residences, approve guest bookings, and inspect live occupancy metrics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              switchRole("admin");
              navigate("/admin");
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors shrink-0 cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" strokeWidth={1.8} />
            Open Admin Portal
          </button>
        </div>
      </section>
    </div>
  );
}
