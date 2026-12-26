import { useState, useMemo } from "react";
import { Search, Mail, Phone } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency, formatDate } from "../../utils/formatters";

export default function AdminCustomersPage() {
  const { customers } = useApp();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      `${c.name} ${c.email} ${c.cities.join(" ")}`.toLowerCase().includes(q)
    );
  }, [customers, query]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
          Guest Directory
        </p>
        <h1 className="font-display text-3xl font-semibold text-ink mt-1">
          Guests ({customers.length})
        </h1>
        <p className="text-sm text-muted mt-1">
          Automatically aggregated from live reservation history.
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guest name, email, destination..."
          className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((guest) => (
          <article
            key={guest.id}
            className="p-5 bg-card border border-border rounded-xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-accent-soft text-accent font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                  {guest.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="min-w-0">
                  <h2 className="font-semibold text-ink truncate">{guest.name}</h2>
                  <p className="text-xs text-muted truncate flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {guest.email}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-surface border border-border text-ink tabular-nums shrink-0">
                {guest.totalBookings} stays
              </span>
            </div>

            <div className="text-xs text-muted flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-accent" />
              {guest.phone}
            </div>

            <div className="pt-3 border-t border-border flex items-baseline justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-muted">
                  Lifetime Value
                </div>
                <div className="font-mono text-base font-semibold text-ink tabular-nums">
                  {formatCurrency(guest.totalSpent)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono uppercase text-muted">
                  Last Stay
                </div>
                <div className="font-mono text-xs text-ink">
                  {formatDate(guest.lastBooking)}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
