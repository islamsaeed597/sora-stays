import { Link } from "react-router-dom";
import { ArrowRight, Compass, Layers, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      <section className="space-y-5 pb-10 border-b border-border">
        <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
          Our Philosophy
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink leading-tight">
          Architecture shapes how we rest, think, and remember a place.
        </h1>
        <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl">
          SORA was founded as an antidote to algorithmic listings and generic hotel
          rooms. We partner directly with architects, preservationists, and independent
          hosts to open rare private residences to discerning travelers.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Compass,
            metric: "< 4%",
            title: "Curation Standard",
            desc: "Every residence is evaluated for natural daylight, acoustic calm, local materiality, and functional kitchens.",
          },
          {
            icon: Layers,
            metric: "100%",
            title: "Verified Provenance",
            desc: "Original architectural photography, honest floor areas, and direct host relationships — zero stock clichés.",
          },
          {
            icon: Globe,
            metric: "11 Countries",
            title: "Global Footprint",
            desc: "From Kyoto machiya townhouses to Tuscan travertine villas and Swiss alpine timber chalets.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-6 bg-card border border-border rounded-xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <span className="font-mono text-sm font-semibold text-accent">
                  {item.metric}
                </span>
              </div>
              <h2 className="font-display text-xl font-semibold text-ink">
                {item.title}
              </h2>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="p-8 bg-surface border border-border rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Ready to discover your next stay?
          </h2>
          <p className="text-sm text-muted mt-1">
            Browse our full residence archive with transparent pricing and instant availability.
          </p>
        </div>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors shrink-0"
        >
          Explore Archive
          <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
        </Link>
      </section>
    </div>
  );
}
