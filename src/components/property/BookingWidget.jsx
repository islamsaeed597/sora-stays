import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Calendar, Users, Minus, Plus, CheckCircle2, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import {
  calculateNights,
  calculateBookingPrice,
  formatCurrency,
  getDefaultDates,
} from "../../utils/formatters";

export default function BookingWidget({ property }) {
  const { user, createReservation } = useApp();
  const defaults = useMemo(() => getDefaultDates(), []);

  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(Math.min(2, property.maxGuests || 2));
  const [guestName, setGuestName] = useState(user?.name || "Alex Mercer");
  const [guestEmail, setGuestEmail] = useState(user?.email || "alex.mercer@sora.demo");
  const guestPhone = user?.phone || "+1 (212) 555-0101";
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [error, setError] = useState("");

  const nights = calculateNights(checkIn, checkOut);
  const pricing = calculateBookingPrice(
    property.pricePerNight,
    property.cleaningFee || 80,
    nights > 0 ? nights : 1
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (nights < 1) {
      setError("Check-out date must be after check-in date.");
      return;
    }
    if (!guestName.trim() || !guestEmail.trim()) {
      setError("Please provide your name and email address.");
      return;
    }

    const created = createReservation({
      propertyId: property.id,
      propertyName: property.name,
      propertyCity: `${property.city}, ${property.country}`,
      propertyImage: property.images?.[0],
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
      checkIn,
      checkOut,
      nights,
      guests,
      nightlyRate: property.pricePerNight,
      cleaningFee: pricing.cleaningFee,
      serviceFee: pricing.serviceFee,
      totalPrice: pricing.total,
      instantBook: property.instantBook,
    });

    setConfirmedBooking(created);
  };

  if (confirmedBooking) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-success-soft text-success flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-success font-medium">
              {confirmedBooking.status === "confirmed" ? "Confirmed" : "Request Received"}
            </p>
            <h3 className="font-display text-xl font-semibold text-ink mt-0.5">
              Booking {confirmedBooking.bookingCode}
            </h3>
            <p className="text-xs text-muted mt-1">
              Synced live to My Trips and the Admin Reservations desk.
            </p>
          </div>
        </div>

        <div className="p-4 bg-surface border border-border rounded-lg space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted">Dates</span>
            <span className="font-mono text-ink">
              {confirmedBooking.checkIn} → {confirmedBooking.checkOut}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Guests</span>
            <span className="font-mono text-ink">{confirmedBooking.guests} guests</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-border font-semibold">
            <span className="text-ink">Total</span>
            <span className="font-mono text-ink tabular-nums">
              {formatCurrency(confirmedBooking.totalPrice)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            to="/trips"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            View in My Trips
            <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
          </Link>
          <button
            type="button"
            onClick={() => setConfirmedBooking(null)}
            className="w-full px-4 py-2 rounded-lg border border-border text-xs font-medium text-muted hover:text-ink hover:bg-surface transition-colors cursor-pointer"
          >
            Book another date
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-xl p-6 space-y-5"
    >
      <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-border">
        <div>
          <span className="font-mono text-2xl font-semibold text-ink tabular-nums">
            {formatCurrency(property.pricePerNight)}
          </span>
          <span className="text-xs text-muted"> / night</span>
        </div>
        {property.instantBook ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-accent font-medium">
            <Zap className="w-3.5 h-3.5" strokeWidth={2} />
            Instant Book
          </span>
        ) : (
          <span className="text-[11px] font-mono text-muted">Host approval</span>
        )}
      </div>

      {/* Date Range */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-muted mb-1.5">
            Check-in
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs font-mono border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-muted mb-1.5">
            Check-out
          </label>
          <div className="relative">
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs font-mono border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Guests Stepper */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border border-border rounded-lg bg-surface">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-muted" strokeWidth={1.75} />
          <div>
            <div className="text-xs font-medium text-ink">Guests</div>
            <div className="text-[11px] text-muted">Max {property.maxGuests} allowed</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            disabled={guests <= 1}
            className="w-7 h-7 rounded-md border border-border bg-card flex items-center justify-center text-ink hover:bg-surface disabled:opacity-40 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
          <span className="font-mono text-sm font-semibold w-5 text-center tabular-nums">
            {guests}
          </span>
          <button
            type="button"
            onClick={() => setGuests((g) => Math.min(property.maxGuests, g + 1))}
            disabled={guests >= property.maxGuests}
            className="w-7 h-7 rounded-md border border-border bg-card flex items-center justify-center text-ink hover:bg-surface disabled:opacity-40 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Guest Contact */}
      <div className="space-y-2.5">
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          placeholder="Full name"
          required
          className="w-full px-3.5 py-2 text-xs border border-border rounded-lg focus:outline-none focus:border-accent"
        />
        <input
          type="email"
          value={guestEmail}
          onChange={(e) => setGuestEmail(e.target.value)}
          placeholder="Email address"
          required
          className="w-full px-3.5 py-2 text-xs border border-border rounded-lg focus:outline-none focus:border-accent"
        />
      </div>

      {error && (
        <p className="text-xs text-danger bg-danger-soft border border-danger/25 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}

      {/* Itemized Price Breakdown */}
      <div className="pt-4 border-t border-border space-y-2 text-xs">
        <div className="flex justify-between text-muted">
          <span>
            {formatCurrency(property.pricePerNight)} × {pricing.nights}{" "}
            {pricing.nights === 1 ? "night" : "nights"}
          </span>
          <span className="font-mono text-ink tabular-nums">
            {formatCurrency(pricing.accommodation)}
          </span>
        </div>
        <div className="flex justify-between text-muted">
          <span>Cleaning & preparation</span>
          <span className="font-mono text-ink tabular-nums">
            {formatCurrency(pricing.cleaningFee)}
          </span>
        </div>
        <div className="flex justify-between text-muted">
          <span>SORA concierge fee (10%)</span>
          <span className="font-mono text-ink tabular-nums">
            {formatCurrency(pricing.serviceFee)}
          </span>
        </div>
        <div className="flex justify-between pt-3 border-t border-border text-sm font-semibold text-ink">
          <span>Total</span>
          <span className="font-mono tabular-nums">{formatCurrency(pricing.total)}</span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
      >
        <Calendar className="w-4 h-4" strokeWidth={1.8} />
        {property.instantBook ? "Confirm Reservation" : "Request Reservation"}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
        <ShieldCheck className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
        Free cancellation up to 7 days before check-in
      </div>
    </form>
  );
}
