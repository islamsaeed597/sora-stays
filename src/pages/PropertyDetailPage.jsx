import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Heart,
  Scale,
  BedDouble,
  Bath,
  Users,
  Maximize2,
  Check,
  MessageSquarePlus,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import BookingWidget from "../components/property/BookingWidget";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import { formatDate } from "../utils/formatters";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const {
    properties,
    reviews,
    wishlist,
    compareIds,
    toggleWishlist,
    toggleCompare,
    addReview,
    user,
  } = useApp();

  const property = properties.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Review form state
  const [reviewName, setReviewName] = useState(user?.name || "Alex Mercer");
  const [reviewLocation, setReviewLocation] = useState("San Francisco, USA");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  const propertyReviews = useMemo(
    () => reviews.filter((r) => r.propertyId === id),
    [reviews, id]
  );

  const categoryAverages = useMemo(() => {
    if (propertyReviews.length === 0) {
      return { cleanliness: 4.9, architecture: 5.0, location: 4.9, hospitality: 4.9 };
    }
    const avg = (key) =>
      (
        propertyReviews.reduce((acc, r) => acc + (Number(r[key]) || r.rating), 0) /
        propertyReviews.length
      ).toFixed(1);
    return {
      cleanliness: avg("cleanliness"),
      architecture: avg("architecture"),
      location: avg("location"),
      hospitality: avg("hospitality"),
    };
  }, [propertyReviews]);

  if (!property) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold">Residence not found</h1>
        <p className="text-sm text-muted">
          This listing may have been removed or the URL is incorrect.
        </p>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-fg text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Residences
        </Link>
      </div>
    );
  }

  const isSaved = wishlist.includes(property.id);
  const isCompared = compareIds.includes(property.id);
  const images = property.images?.length ? property.images : [];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addReview({
      propertyId: property.id,
      guestName: reviewName.trim() || "Verified Guest",
      guestLocation: reviewLocation.trim() || "International",
      rating: Number(reviewRating),
      cleanliness: Number(reviewRating),
      architecture: Number(reviewRating),
      location: Number(reviewRating),
      hospitality: Number(reviewRating),
      comment: reviewComment.trim(),
    });
    setReviewComment("");
    setShowReviewForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Breadcrumb + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
          Back to archive
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              isCompared
                ? "bg-accent text-accent-fg border-accent"
                : "bg-card text-ink border-border hover:border-accent"
            }`}
          >
            <Scale className="w-3.5 h-3.5" strokeWidth={1.8} />
            {isCompared ? "In Compare" : "Compare"}
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(property.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              isSaved
                ? "bg-danger text-white border-danger"
                : "bg-card text-ink border-border hover:border-danger"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} strokeWidth={1.8} />
            {isSaved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Title Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{property.type}</Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <MapPin className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
            {property.address}, {property.city}, {property.country}
          </span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink">
          {property.name}
        </h1>
        <p className="text-base text-muted max-w-2xl">{property.tagline}</p>
      </div>

      {/* Editorial Photo Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-8">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-border bg-surface block cursor-pointer group"
          >
            <img
              src={images[activeImage] || images[0]}
              alt={property.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </button>
        </div>
        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
          {images.slice(0, 3).map((img, idx) => (
            <button
              key={img + idx}
              type="button"
              onClick={() => setActiveImage(idx)}
              className={`aspect-[16/9] lg:aspect-auto lg:h-full rounded-xl overflow-hidden border transition-all cursor-pointer ${
                activeImage === idx
                  ? "border-accent ring-2 ring-accent/30"
                  : "border-border opacity-80 hover:opacity-100"
              }`}
            >
              <img src={img} alt={`${property.name} view ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Content + Sticky Booking Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-10">
          {/* Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: BedDouble, label: "Bedrooms", value: `${property.bedrooms} Bedrooms` },
              { icon: Bath, label: "Bathrooms", value: `${property.bathrooms} Bathrooms` },
              { icon: Users, label: "Capacity", value: `Up to ${property.maxGuests}` },
              { icon: Maximize2, label: "Interior Area", value: `${property.areaSqm || 180} m²` },
            ].map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="p-4 bg-surface border border-border rounded-xl space-y-1"
                >
                  <Icon className="w-4 h-4 text-accent" strokeWidth={1.75} />
                  <div className="text-[11px] font-mono uppercase text-muted pt-1">
                    {spec.label}
                  </div>
                  <div className="text-sm font-semibold text-ink">{spec.value}</div>
                </div>
              );
            })}
          </div>

          {/* Description & Architectural Notes */}
          <section className="space-y-4 pb-8 border-b border-border">
            <h2 className="font-display text-2xl font-semibold text-ink">
              About this residence
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {property.description}
            </p>
            {property.architecturalNotes && (
              <div className="p-4 bg-surface border-l-2 border-accent rounded-r-lg">
                <div className="text-[11px] font-mono uppercase tracking-wider text-accent font-medium">
                  Architectural Note
                </div>
                <p className="text-sm text-ink mt-1">{property.architecturalNotes}</p>
              </div>
            )}
          </section>

          {/* Amenities */}
          <section className="space-y-4 pb-8 border-b border-border">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Amenities &amp; provisions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2.5 p-3 bg-card border border-border rounded-lg text-sm text-ink"
                >
                  <Check className="w-4 h-4 text-accent shrink-0" strokeWidth={2} />
                  {amenity}
                </div>
              ))}
            </div>
          </section>

          {/* Host Card */}
          <section className="p-5 bg-surface border border-border rounded-xl flex items-center gap-4">
            <img
              src={
                property.hostAvatar ||
                "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300"
              }
              alt={property.hostName}
              className="w-14 h-14 rounded-full object-cover border border-border shrink-0"
            />
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Hosted by
              </div>
              <div className="font-display text-lg font-semibold text-ink">
                {property.hostName}
              </div>
              <div className="text-xs text-muted">
                {property.hostRole || "Verified SORA Host"}
              </div>
            </div>
          </section>

          {/* Reviews Section */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink flex items-center gap-2">
                  Guest reviews
                  <span className="inline-flex items-center gap-1 text-base font-mono text-accent">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    {Number(property.rating).toFixed(2)}
                  </span>
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  Based on {property.reviewCount} verified stays ({propertyReviews.length} written notes shown)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((v) => !v)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-card text-xs font-semibold text-ink hover:border-accent transition-colors cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4 text-accent" strokeWidth={1.8} />
                {showReviewForm ? "Cancel" : "Write a Review"}
              </button>
            </div>

            {/* Category Breakdown Bars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-surface border border-border rounded-xl">
              {Object.entries(categoryAverages).map(([key, score]) => (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="capitalize text-muted">{key}</span>
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      {score}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${(Number(score) / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Add Review Form */}
            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="p-5 bg-card border border-border rounded-xl space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-muted mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      required
                      className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-muted mb-1">
                      City / Country
                    </label>
                    <input
                      type="text"
                      value={reviewLocation}
                      onChange={(e) => setReviewLocation(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-border rounded-lg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-muted mb-1">
                      Rating
                    </label>
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs font-mono border border-border rounded-lg focus:outline-none focus:border-accent"
                    >
                      <option value={5}>5.0 — Extraordinary</option>
                      <option value={4.5}>4.5 — Excellent</option>
                      <option value={4}>4.0 — Very Good</option>
                      <option value={3.5}>3.5 — Good</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-muted mb-1">
                    Your Experience
                  </label>
                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share impressions on the architecture, light, neighborhood, and hospitality..."
                    required
                    className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {propertyReviews.length === 0 ? (
                <p className="text-sm text-muted py-4">
                  No written guest notes yet — be the first to share your experience.
                </p>
              ) : (
                propertyReviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="p-5 bg-card border border-border rounded-xl space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-ink">
                          {rev.guestName}
                        </div>
                        <div className="text-xs text-muted">
                          {rev.guestLocation} · {formatDate(rev.createdAt)}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent-soft text-accent font-mono text-xs font-semibold tabular-nums">
                        <Star className="w-3 h-3 fill-current" />
                        {Number(rev.rating).toFixed(1)}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{rev.comment}</p>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Sticky Booking Column */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <BookingWidget property={property} />
        </aside>
      </div>

      {/* Lightbox Modal */}
      <Modal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={property.name}
        subtitle={`Photo ${activeImage + 1} of ${images.length}`}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          <div className="aspect-[16/10] rounded-lg overflow-hidden bg-surface border border-border">
            <img
              src={images[activeImage] || images[0]}
              alt={property.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`w-24 h-16 rounded-md overflow-hidden border shrink-0 cursor-pointer ${
                  activeImage === idx ? "border-accent ring-2 ring-accent/30" : "border-border opacity-70"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
