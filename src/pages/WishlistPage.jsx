import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import PropertyCard from "../components/property/PropertyCard";
import EmptyState from "../components/ui/EmptyState";

export default function WishlistPage() {
  const { wishlist, properties } = useApp();
  const savedProperties = properties.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="pb-6 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Saved Collection
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            Your wishlist
          </h1>
          <p className="text-sm text-muted mt-1">
            {savedProperties.length} saved{" "}
            {savedProperties.length === 1 ? "residence" : "residences"} stored locally in your browser.
          </p>
        </div>

        <Link
          to="/properties"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
        >
          Continue browsing
          <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
        </Link>
      </div>

      {savedProperties.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved residences yet"
          description="Tap the heart icon on any residence to shortlist your favorite architectural stays."
          action={
            <Link
              to="/properties"
              className="px-4 py-2 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors"
            >
              Explore Residences
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
