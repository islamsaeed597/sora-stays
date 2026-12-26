import { Link } from "react-router-dom";
import { Heart, Scale, Star, MapPin, Zap, ArrowUpRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/formatters";

export default function PropertyCard({ property }) {
  const { wishlist, compareIds, toggleWishlist, toggleCompare } = useApp();
  const isSaved = wishlist.includes(property.id);
  const isCompared = compareIds.includes(property.id);

  return (
    <article className="group bg-card border border-border rounded-xl overflow-hidden flex flex-col transition-colors hover:border-accent/50">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface border-b border-border">
        <Link to={`/properties/${property.id}`} className="block w-full h-full">
          <img
            src={property.images?.[0]}
            alt={property.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top Left Tag */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider font-medium bg-card/95 text-ink border border-border rounded-md">
            {property.type}
          </span>
          {property.instantBook && (
            <span
              title="Instant confirmation"
              className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono uppercase tracking-wider font-medium bg-accent text-accent-fg rounded-md"
            >
              <Zap className="w-2.5 h-2.5" strokeWidth={2.2} />
              Instant
            </span>
          )}
        </div>

        {/* Top Right Actions */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            aria-label={isCompared ? "Remove from comparison" : "Add to comparison"}
            title={isCompared ? "In comparison tray" : "Compare residence"}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isCompared
                ? "bg-accent text-accent-fg border-accent"
                : "bg-card/95 text-ink border-border hover:border-accent"
            }`}
          >
            <Scale className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(property.id)}
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
            title={isSaved ? "Saved" : "Save residence"}
            className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              isSaved
                ? "bg-danger text-white border-danger"
                : "bg-card/95 text-ink border-border hover:border-danger"
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`}
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-accent" strokeWidth={1.75} />
              <span className="truncate">
                {property.city}, {property.country}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink tabular-nums shrink-0">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" strokeWidth={1.5} />
              {Number(property.rating).toFixed(2)}
            </span>
          </div>

          <Link to={`/properties/${property.id}`} className="block mt-1.5">
            <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
              {property.name}
            </h3>
          </Link>

          <p className="text-xs text-muted mt-1 line-clamp-1">{property.tagline}</p>

          <div className="flex items-center gap-2 text-[11px] font-mono text-muted mt-2.5">
            <span>{property.bedrooms} bd</span>
            <span>·</span>
            <span>{property.bathrooms} ba</span>
            <span>·</span>
            <span>Up to {property.maxGuests} guests</span>
            {property.areaSqm && (
              <>
                <span>·</span>
                <span>{property.areaSqm} m²</span>
              </>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-border flex items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-base font-semibold text-ink tabular-nums">
              {formatCurrency(property.pricePerNight)}
            </span>
            <span className="text-xs text-muted"> / night</span>
          </div>
          <Link
            to={`/properties/${property.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            Inspect
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </article>
  );
}
