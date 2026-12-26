import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Save, Check } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { ALL_AMENITIES, PROPERTY_TYPES } from "../../data/seedData";

const INITIAL_FORM = {
  name: "",
  tagline: "",
  type: "villa",
  address: "",
  city: "",
  country: "",
  region: "Europe",
  pricePerNight: 350,
  cleaningFee: 85,
  maxGuests: 4,
  bedrooms: 2,
  bathrooms: 2,
  areaSqm: 180,
  description: "",
  architecturalNotes: "",
  hostName: "Clara Lindholm",
  hostRole: "SORA Curated Host",
  image1:
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200",
  image2:
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
  image3:
    "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1200",
  amenities: ["High-Speed WiFi", "Chef's Kitchen", "Climate Control"],
  instantBook: true,
  featured: false,
  status: "active",
};

export default function AdminPropertyFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { properties, createProperty, updateProperty } = useApp();

  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    if (!isEditing) return;
    const found = properties.find((p) => p.id === id);
    if (!found) return;
    setForm({
      name: found.name || "",
      tagline: found.tagline || "",
      type: found.type || "villa",
      address: found.address || "",
      city: found.city || "",
      country: found.country || "",
      region: found.region || "Europe",
      pricePerNight: found.pricePerNight || 350,
      cleaningFee: found.cleaningFee || 85,
      maxGuests: found.maxGuests || 4,
      bedrooms: found.bedrooms || 2,
      bathrooms: found.bathrooms || 2,
      areaSqm: found.areaSqm || 180,
      description: found.description || "",
      architecturalNotes: found.architecturalNotes || "",
      hostName: found.hostName || "Clara Lindholm",
      hostRole: found.hostRole || "SORA Curated Host",
      image1: found.images?.[0] || "",
      image2: found.images?.[1] || "",
      image3: found.images?.[2] || "",
      amenities: found.amenities || [],
      instantBook: Boolean(found.instantBook),
      featured: Boolean(found.featured),
      status: found.status || "active",
    });
  }, [id, isEditing, properties]);

  const toggleAmenity = (amenity) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const images = [form.image1, form.image2, form.image3]
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: form.name.trim(),
      tagline: form.tagline.trim(),
      type: form.type,
      address: form.address.trim(),
      city: form.city.trim(),
      country: form.country.trim(),
      region: form.region,
      pricePerNight: Number(form.pricePerNight) || 250,
      cleaningFee: Number(form.cleaningFee) || 70,
      maxGuests: Number(form.maxGuests) || 2,
      bedrooms: Number(form.bedrooms) || 1,
      bathrooms: Number(form.bathrooms) || 1,
      areaSqm: Number(form.areaSqm) || 120,
      description: form.description.trim(),
      architecturalNotes: form.architecturalNotes.trim(),
      hostName: form.hostName.trim(),
      hostRole: form.hostRole.trim(),
      images:
        images.length > 0
          ? images
          : [
              "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200",
            ],
      amenities: form.amenities,
      instantBook: form.instantBook,
      featured: form.featured,
      status: form.status,
    };

    if (isEditing) {
      updateProperty(id, payload);
    } else {
      createProperty(payload);
    }
    navigate("/admin/properties");
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-2">
        <Link
          to="/admin/properties"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-muted hover:text-ink"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to residences
        </Link>
        <h1 className="font-display text-3xl font-semibold text-ink">
          {isEditing ? "Edit residence" : "Publish new residence"}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 sm:p-8 bg-card border border-border rounded-xl space-y-6"
      >
        {/* Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Residence Title *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Villa Serra Tramuntana"
              className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Editorial Tagline *
            </label>
            <input
              type="text"
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="One-line architectural summary"
              className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Typology
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="active">Active (Live on storefront)</option>
              <option value="draft">Draft (Hidden)</option>
            </select>
          </div>
        </div>

        {/* Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              City *
            </label>
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Tuscany"
              className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Country *
            </label>
            <input
              type="text"
              required
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              placeholder="Italy"
              className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Region
            </label>
            <select
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option>Europe</option>
              <option>North America</option>
              <option>Asia</option>
              <option>Middle East</option>
            </select>
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Street Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Via del Corso 14"
              className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* Pricing & Capacity */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-border">
          {[
            { key: "pricePerNight", label: "Rate ($)" },
            { key: "cleaningFee", label: "Cleaning ($)" },
            { key: "maxGuests", label: "Guests" },
            { key: "bedrooms", label: "Bedrooms" },
            { key: "bathrooms", label: "Bathrooms" },
            { key: "areaSqm", label: "Area (m²)" },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-[11px] font-mono uppercase text-muted mb-1">
                {field.label}
              </label>
              <input
                type="number"
                min={1}
                value={form[field.key]}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full px-3 py-2 text-sm font-mono border border-border rounded-lg focus:outline-none focus:border-accent"
              />
            </div>
          ))}
        </div>

        {/* Descriptions */}
        <div className="space-y-4 pt-4 border-t border-border">
          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Full Description *
            </label>
            <textarea
              rows={4}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the architecture, setting, and guest experience..."
              className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
              Architectural Note
            </label>
            <input
              type="text"
              value={form.architecturalNotes}
              onChange={(e) =>
                setForm({ ...form, architecturalNotes: e.target.value })
              }
              placeholder="Materials, architect, or restoration details..."
              className="w-full px-3.5 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* Images */}
        <div className="space-y-3 pt-4 border-t border-border">
          <p className="text-[11px] font-mono uppercase text-muted">
            Photography URLs (Primary + Gallery)
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {["image1", "image2", "image3"].map((k, idx) => (
              <input
                key={k}
                type="url"
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                placeholder={`Image URL ${idx + 1}`}
                className="w-full px-3.5 py-2 text-xs font-mono border border-border rounded-lg focus:outline-none focus:border-accent"
              />
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="space-y-3 pt-4 border-t border-border">
          <p className="text-[11px] font-mono uppercase text-muted">
            Amenities ({form.amenities.length} selected)
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_AMENITIES.map((amenity) => {
              const selected = form.amenities.includes(amenity);
              return (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border cursor-pointer transition-colors ${
                    selected
                      ? "bg-accent-soft text-accent border-accent/40 font-medium"
                      : "bg-surface text-muted border-border hover:text-ink"
                  }`}
                >
                  {selected && <Check className="w-3 h-3" strokeWidth={2.2} />}
                  {amenity}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-border">
          <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={form.instantBook}
              onChange={(e) => setForm({ ...form, instantBook: e.target.checked })}
              className="accent-[var(--accent)] w-4 h-4"
            />
            Enable Instant Book
          </label>
          <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="accent-[var(--accent)] w-4 h-4"
            />
            Feature on Home Page
          </label>
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-end gap-3">
          <Link
            to="/admin/properties"
            className="px-4 py-2.5 rounded-lg border border-border text-xs font-medium text-ink hover:bg-surface"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" strokeWidth={1.8} />
            {isEditing ? "Save Changes" : "Publish Residence"}
          </button>
        </div>
      </form>
    </div>
  );
}
