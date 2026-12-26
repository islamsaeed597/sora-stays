import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Calendar, MapPin, Users, Receipt, XCircle, ArrowUpRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/formatters";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import EmptyState from "../components/ui/EmptyState";

const STATUS_BADGE = {
  confirmed: "success",
  pending: "warning",
  completed: "accent",
  cancelled: "danger",
};

export default function TripsPage() {
  const { reservations, user, updateReservationStatus } = useApp();
  const [tab, setTab] = useState("all");
  const [receiptBooking, setReceiptBooking] = useState(null);

  // Show user's bookings (or all recent demo bookings when browsing as guest so portfolio reviewers immediately see rich data)
  const myReservations = useMemo(() => {
    const email = user?.email?.toLowerCase();
    const matched = email
      ? reservations.filter((r) => r.guestEmail.toLowerCase() === email)
      : [];
    const list = matched.length > 0 ? matched : reservations.slice(0, 5);
    if (tab === "all") return list;
    if (tab === "upcoming") {
      return list.filter((r) => r.status === "confirmed" || r.status === "pending");
    }
    return list.filter((r) => r.status === tab);
  }, [reservations, user, tab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="pb-6 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Guest Itinerary
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
            My trips
          </h1>
          <p className="text-sm text-muted mt-1">
            Reservations booked here sync immediately with the Admin Operations Console.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: "All" },
            { id: "upcoming", label: "Upcoming" },
            { id: "completed", label: "Completed" },
            { id: "cancelled", label: "Cancelled" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-accent text-accent-fg border-accent"
                  : "bg-card text-muted border-border hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {myReservations.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No trips in this category"
          description="Reserve any architectural residence to see your itinerary and itemized receipt appear here."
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
        <div className="space-y-4">
          {myReservations.map((res) => (
            <article
              key={res.id}
              className="bg-card border border-border rounded-xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 min-w-0">
                <Link
                  to={`/properties/${res.propertyId}`}
                  className="w-full sm:w-36 h-24 rounded-lg overflow-hidden border border-border bg-surface shrink-0 block"
                >
                  <img
                    src={res.propertyImage}
                    alt={res.propertyName}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-muted">{res.bookingCode}</span>
                    <Badge variant={STATUS_BADGE[res.status] || "neutral"}>
                      {res.status}
                    </Badge>
                    <Badge variant={res.paymentStatus === "paid" ? "success" : "neutral"}>
                      {res.paymentStatus}
                    </Badge>
                  </div>
                  <Link
                    to={`/properties/${res.propertyId}`}
                    className="font-display text-lg font-semibold text-ink hover:text-accent inline-flex items-center gap-1"
                  >
                    {res.propertyName}
                    <ArrowUpRight className="w-4 h-4 text-accent" />
                  </Link>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {res.propertyCity}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {formatDate(res.checkIn)} → {formatDate(res.checkOut)} ({res.nights}n)
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-accent" />
                      {res.guests} guests
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-border shrink-0">
                <div className="text-left md:text-right">
                  <div className="text-[11px] font-mono uppercase text-muted">Total</div>
                  <div className="font-mono text-lg font-semibold text-ink tabular-nums">
                    {formatCurrency(res.totalPrice)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReceiptBooking(res)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-xs font-medium text-ink hover:border-accent transition-colors cursor-pointer"
                  >
                    <Receipt className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
                    Receipt
                  </button>
                  {(res.status === "confirmed" || res.status === "pending") && (
                    <button
                      type="button"
                      onClick={() =>
                        updateReservationStatus(res.id, "cancelled", "refunded")
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-medium text-danger hover:bg-danger-soft transition-colors cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Receipt Modal */}
      <Modal
        isOpen={Boolean(receiptBooking)}
        onClose={() => setReceiptBooking(null)}
        title={`Booking Receipt · ${receiptBooking?.bookingCode || ""}`}
        subtitle={receiptBooking?.propertyName}
      >
        {receiptBooking && (
          <div className="space-y-4 text-sm">
            <div className="p-4 bg-surface border border-border rounded-lg space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted">Guest</span>
                <span className="font-medium text-ink">{receiptBooking.guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Email</span>
                <span className="font-mono text-ink">{receiptBooking.guestEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Stay Dates</span>
                <span className="font-mono text-ink">
                  {formatDate(receiptBooking.checkIn)} — {formatDate(receiptBooking.checkOut)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Status</span>
                <span className="uppercase font-mono text-accent font-semibold">
                  {receiptBooking.status} / {receiptBooking.paymentStatus}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between text-muted">
                <span>
                  {formatCurrency(receiptBooking.nightlyRate)} × {receiptBooking.nights} nights
                </span>
                <span className="font-mono text-ink tabular-nums">
                  {formatCurrency(receiptBooking.nightlyRate * receiptBooking.nights)}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Cleaning & preparation</span>
                <span className="font-mono text-ink tabular-nums">
                  {formatCurrency(receiptBooking.cleaningFee)}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>SORA concierge fee</span>
                <span className="font-mono text-ink tabular-nums">
                  {formatCurrency(receiptBooking.serviceFee)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-border text-sm font-semibold text-ink">
                <span>Total Paid</span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(receiptBooking.totalPrice)}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
