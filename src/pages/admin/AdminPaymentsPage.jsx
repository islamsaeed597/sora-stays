import { useMemo, useState } from "react";
import { Download, CheckCircle2, RotateCcw } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency, formatDate } from "../../utils/formatters";
import Badge from "../../components/ui/Badge";

const PAY_BADGE = {
  paid: "success",
  pending: "warning",
  refunded: "danger",
};

export default function AdminPaymentsPage() {
  const { reservations, updateReservationStatus, addToast } = useApp();
  const [filter, setFilter] = useState("all");

  const totals = useMemo(() => {
    const sum = (status) =>
      reservations
        .filter((r) => r.paymentStatus === status)
        .reduce((acc, r) => acc + (Number(r.totalPrice) || 0), 0);
    return {
      paid: sum("paid"),
      pending: sum("pending"),
      refunded: sum("refunded"),
    };
  }, [reservations]);

  const filtered = useMemo(() => {
    if (filter === "all") return reservations;
    return reservations.filter((r) => r.paymentStatus === filter);
  }, [reservations, filter]);

  const exportCsv = () => {
    const headers = [
      "Booking Code",
      "Guest",
      "Residence",
      "Check-In",
      "Nights",
      "Total USD",
      "Payment Status",
    ];
    const rows = filtered.map((r) => [
      r.bookingCode,
      `"${r.guestName}"`,
      `"${r.propertyName}"`,
      r.checkIn,
      r.nights,
      r.totalPrice,
      r.paymentStatus,
    ]);
    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sora-payments-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addToast("Payment ledger exported to CSV", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Financial Ledger
          </p>
          <h1 className="font-display text-3xl font-semibold text-ink mt-1">
            Payments &amp; payouts
          </h1>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-xs font-semibold text-ink hover:border-accent transition-colors cursor-pointer self-start sm:self-end"
        >
          <Download className="w-3.5 h-3.5 text-accent" strokeWidth={1.9} />
          Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-card border border-border rounded-xl">
          <div className="text-xs text-muted">Settled &amp; Paid</div>
          <div className="font-mono text-2xl font-semibold text-success tabular-nums mt-1">
            {formatCurrency(totals.paid)}
          </div>
        </div>
        <div className="p-5 bg-card border border-border rounded-xl">
          <div className="text-xs text-muted">Awaiting Capture</div>
          <div className="font-mono text-2xl font-semibold text-warning tabular-nums mt-1">
            {formatCurrency(totals.pending)}
          </div>
        </div>
        <div className="p-5 bg-card border border-border rounded-xl">
          <div className="text-xs text-muted">Refunded</div>
          <div className="font-mono text-2xl font-semibold text-danger tabular-nums mt-1">
            {formatCurrency(totals.refunded)}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5">
        {["all", "paid", "pending", "refunded"].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3 py-1.5 text-xs font-medium capitalize rounded-lg border cursor-pointer transition-colors ${
              filter === st
                ? "bg-accent text-accent-fg border-accent"
                : "bg-card text-muted border-border hover:text-ink"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Ledger Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-border bg-surface/60 text-[11px] font-mono uppercase tracking-wider text-muted">
                <th className="py-3 px-5">Reference</th>
                <th className="py-3 px-5">Guest</th>
                <th className="py-3 px-5">Residence</th>
                <th className="py-3 px-5">Date</th>
                <th className="py-3 px-5">Amount</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filtered.map((res) => (
                <tr key={res.id} className="hover:bg-surface/40 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs text-muted">
                    {res.bookingCode}
                  </td>
                  <td className="py-3.5 px-5 font-medium text-ink">{res.guestName}</td>
                  <td className="py-3.5 px-5 text-muted">{res.propertyName}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-muted">
                    {formatDate(res.createdAt)}
                  </td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-ink tabular-nums">
                    {formatCurrency(res.totalPrice)}
                  </td>
                  <td className="py-3.5 px-5">
                    <Badge variant={PAY_BADGE[res.paymentStatus] || "neutral"}>
                      {res.paymentStatus}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    {res.paymentStatus === "pending" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateReservationStatus(res.id, "confirmed", "paid")
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-fg text-xs font-medium hover:bg-accent-hover cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Paid
                      </button>
                    )}
                    {res.paymentStatus === "paid" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateReservationStatus(res.id, "cancelled", "refunded")
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border text-xs text-muted hover:text-danger hover:border-danger cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Refund
                      </button>
                    )}
                    {res.paymentStatus === "refunded" && (
                      <span className="text-xs font-mono text-muted">Settled</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
