import { useState, useMemo } from "react";
import { Search, Check, XCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency, formatDate } from "../../utils/formatters";
import Badge from "../../components/ui/Badge";
import Pagination from "../../components/ui/Pagination";

const PAGE_SIZE = 8;

const STATUS_BADGE = {
  confirmed: "success",
  pending: "warning",
  completed: "accent",
  cancelled: "danger",
};

export default function AdminReservationsPage() {
  const { reservations, updateReservationStatus } = useApp();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return reservations.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return `${r.bookingCode} ${r.guestName} ${r.guestEmail} ${r.propertyName}`
        .toLowerCase()
        .includes(q);
    });
  }, [reservations, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
          Booking Desk
        </p>
        <h1 className="font-display text-3xl font-semibold text-ink mt-1">
          Reservations ({reservations.length})
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search booking code, guest, residence..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {["all", "pending", "confirmed", "completed", "cancelled"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`px-3 py-1.5 text-xs font-medium capitalize rounded-lg border cursor-pointer transition-colors ${
                statusFilter === st
                  ? "bg-accent text-accent-fg border-accent"
                  : "bg-card text-muted border-border hover:text-ink"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-border bg-surface/60 text-[11px] font-mono uppercase tracking-wider text-muted">
                <th className="py-3 px-5">Code</th>
                <th className="py-3 px-5">Guest</th>
                <th className="py-3 px-5">Residence</th>
                <th className="py-3 px-5">Stay Window</th>
                <th className="py-3 px-5">Total</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {paginated.map((res) => (
                <tr key={res.id} className="hover:bg-surface/40 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs text-muted">
                    {res.bookingCode}
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-medium text-ink">{res.guestName}</div>
                    <div className="text-xs text-muted">{res.guestEmail}</div>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-medium text-ink">{res.propertyName}</div>
                    <div className="text-xs text-muted">{res.guests} guests</div>
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-muted">
                    {formatDate(res.checkIn)} → {formatDate(res.checkOut)}
                  </td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-ink tabular-nums">
                    {formatCurrency(res.totalPrice)}
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex flex-col gap-1 items-start">
                      <Badge variant={STATUS_BADGE[res.status] || "neutral"}>
                        {res.status}
                      </Badge>
                      <span className="text-[10px] font-mono uppercase text-muted">
                        {res.paymentStatus}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center justify-end gap-1.5">
                      {res.status === "pending" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateReservationStatus(res.id, "confirmed", "paid")
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-fg text-xs font-medium hover:bg-accent-hover cursor-pointer"
                        >
                          <Check className="w-3 h-3" strokeWidth={2.2} />
                          Confirm
                        </button>
                      )}
                      {res.status === "confirmed" && (
                        <button
                          type="button"
                          onClick={() =>
                            updateReservationStatus(res.id, "completed", "paid")
                          }
                          className="px-2.5 py-1 rounded-md border border-border bg-surface text-xs font-medium text-ink hover:border-accent cursor-pointer"
                        >
                          Complete
                        </button>
                      )}
                      {(res.status === "pending" || res.status === "confirmed") && (
                        <button
                          type="button"
                          onClick={() =>
                            updateReservationStatus(res.id, "cancelled", "refunded")
                          }
                          title="Cancel booking"
                          className="p-1.5 rounded-md border border-border text-muted hover:text-danger hover:border-danger cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" strokeWidth={1.8} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
