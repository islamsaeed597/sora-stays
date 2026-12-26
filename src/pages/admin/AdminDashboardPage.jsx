import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  DollarSign,
  Building2,
  CalendarCheck,
  Star,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { MONTHLY_REVENUE_BASELINE, PROPERTY_TYPES } from "../../data/seedData";
import { formatCurrency, formatDate } from "../../utils/formatters";
import Badge from "../../components/ui/Badge";

const STATUS_BADGE = {
  confirmed: "success",
  pending: "warning",
  completed: "accent",
  cancelled: "danger",
};

export default function AdminDashboardPage() {
  const { properties, reservations, updateReservationStatus } = useApp();
  const [chartMetric, setChartMetric] = useState("revenue");

  const stats = useMemo(() => {
    const activeListings = properties.filter((p) => p.status === "active").length;
    const collectedRevenue = reservations
      .filter((r) => r.paymentStatus === "paid")
      .reduce((sum, r) => sum + (Number(r.totalPrice) || 0), 0);
    const pendingBookings = reservations.filter((r) => r.status === "pending").length;
    const confirmedBookings = reservations.filter(
      (r) => r.status === "confirmed" || r.status === "completed"
    ).length;
    const avgRating =
      properties.length > 0
        ? (
            properties.reduce((sum, p) => sum + (Number(p.rating) || 4.8), 0) /
            properties.length
          ).toFixed(2)
        : "0.00";
    return {
      activeListings,
      totalListings: properties.length,
      collectedRevenue,
      pendingBookings,
      confirmedBookings,
      avgRating,
    };
  }, [properties, reservations]);

  const chartData = useMemo(() => {
    const liveBoost = Math.round(stats.collectedRevenue * 0.25);
    return MONTHLY_REVENUE_BASELINE.map((m, idx) => ({
      ...m,
      revenue: idx === MONTHLY_REVENUE_BASELINE.length - 1 ? m.revenue + liveBoost : m.revenue,
    }));
  }, [stats.collectedRevenue]);

  const maxChartValue = useMemo(() => {
    return Math.max(
      ...chartData.map((d) => (chartMetric === "revenue" ? d.revenue : d.occupancy)),
      1
    );
  }, [chartData, chartMetric]);

  const typeDistribution = useMemo(() => {
    return PROPERTY_TYPES.map((t) => {
      const count = properties.filter((p) => p.type === t.value).length;
      const pct = properties.length ? Math.round((count / properties.length) * 100) : 0;
      return { ...t, count, pct };
    }).sort((a, b) => b.count - a.count);
  }, [properties]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Portfolio Overview
          </p>
          <h1 className="font-display text-3xl font-semibold text-ink mt-1">
            Operations dashboard
          </h1>
        </div>
        <Link
          to="/admin/properties/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors self-start sm:self-end"
        >
          Publish Residence
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Collected Revenue",
            value: formatCurrency(stats.collectedRevenue),
            sub: `${stats.confirmedBookings} settled bookings`,
            icon: DollarSign,
          },
          {
            label: "Active Residences",
            value: `${stats.activeListings} / ${stats.totalListings}`,
            sub: `${stats.totalListings - stats.activeListings} in draft or review`,
            icon: Building2,
          },
          {
            label: "Pending Approvals",
            value: String(stats.pendingBookings),
            sub: "Awaiting host confirmation",
            icon: CalendarCheck,
          },
          {
            label: "Portfolio Rating",
            value: stats.avgRating,
            sub: "Across all verified stays",
            icon: Star,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="p-5 bg-card border border-border rounded-xl space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted">{kpi.label}</span>
                <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </div>
              </div>
              <div className="font-mono text-2xl font-semibold text-ink tabular-nums">
                {kpi.value}
              </div>
              <div className="text-[11px] font-mono text-muted">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Revenue / Occupancy Bar Chart */}
        <div className="lg:col-span-8 p-6 bg-card border border-border rounded-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">
                6-Month Performance
              </h2>
              <p className="text-xs text-muted">
                Live bookings automatically reflect in current period totals.
              </p>
            </div>
            <div className="inline-flex p-1 bg-surface border border-border rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setChartMetric("revenue")}
                className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  chartMetric === "revenue" ? "bg-card text-ink" : "text-muted"
                }`}
              >
                Revenue
              </button>
              <button
                type="button"
                onClick={() => setChartMetric("occupancy")}
                className={`px-3 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  chartMetric === "occupancy" ? "bg-card text-ink" : "text-muted"
                }`}
              >
                Occupancy %
              </button>
            </div>
          </div>

          <div className="h-56 flex items-end gap-3 sm:gap-5 pt-6 border-b border-border pb-2">
            {chartData.map((d) => {
              const val = chartMetric === "revenue" ? d.revenue : d.occupancy;
              const heightPct = Math.max(12, Math.round((val / maxChartValue) * 100));
              return (
                <div
                  key={d.month}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group"
                >
                  <span className="font-mono text-[11px] text-muted group-hover:text-ink tabular-nums transition-colors">
                    {chartMetric === "revenue"
                      ? `$${Math.round(val / 1000)}k`
                      : `${val}%`}
                  </span>
                  <div className="w-full max-w-[48px] bg-surface border border-border rounded-t-md h-40 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-accent group-hover:bg-accent-hover transition-all duration-300 rounded-t-sm"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-muted">{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Portfolio Mix */}
        <div className="lg:col-span-4 p-6 bg-card border border-border rounded-xl space-y-5">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">
              Inventory Mix
            </h2>
            <p className="text-xs text-muted">Breakdown by architectural typology.</p>
          </div>
          <div className="space-y-3.5">
            {typeDistribution.map((item) => (
              <div key={item.value} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="font-mono text-muted tabular-nums">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-surface border border-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Reservations */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-ink">
              Recent Reservations
            </h2>
            <p className="text-xs text-muted">Quick approve pending guest requests.</p>
          </div>
          <Link
            to="/admin/reservations"
            className="text-xs font-semibold text-accent hover:text-accent-hover inline-flex items-center gap-1"
          >
            View all
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-border bg-surface/60 text-[11px] font-mono uppercase tracking-wider text-muted">
                <th className="py-3 px-5">Code</th>
                <th className="py-3 px-5">Guest</th>
                <th className="py-3 px-5">Residence</th>
                <th className="py-3 px-5">Dates</th>
                <th className="py-3 px-5">Total</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {reservations.slice(0, 6).map((res) => (
                <tr key={res.id} className="hover:bg-surface/40 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs text-muted">
                    {res.bookingCode}
                  </td>
                  <td className="py-3.5 px-5 font-medium text-ink">{res.guestName}</td>
                  <td className="py-3.5 px-5 text-muted">{res.propertyName}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-muted">
                    {formatDate(res.checkIn)} ({res.nights}n)
                  </td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-ink tabular-nums">
                    {formatCurrency(res.totalPrice)}
                  </td>
                  <td className="py-3.5 px-5">
                    <Badge variant={STATUS_BADGE[res.status] || "neutral"}>
                      {res.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    {res.status === "pending" ? (
                      <button
                        type="button"
                        onClick={() =>
                          updateReservationStatus(res.id, "confirmed", "paid")
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-accent-fg text-xs font-medium hover:bg-accent-hover cursor-pointer"
                      >
                        <Check className="w-3 h-3" strokeWidth={2.2} />
                        Approve
                      </button>
                    ) : (
                      <span className="text-xs font-mono text-muted">—</span>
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
