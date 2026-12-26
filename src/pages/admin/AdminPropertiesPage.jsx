import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  Star,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/formatters";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import Pagination from "../../components/ui/Pagination";

const PAGE_SIZE = 8;

export default function AdminPropertiesPage() {
  const { properties, updateProperty, deleteProperty } = useApp();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      return `${p.name} ${p.city} ${p.country} ${p.type}`.toLowerCase().includes(q);
    });
  }, [properties, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleStatus = (prop) => {
    const next = prop.status === "active" ? "draft" : "active";
    updateProperty(prop.id, { status: next });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
            Catalog Management
          </p>
          <h1 className="font-display text-3xl font-semibold text-ink mt-1">
            Residences ({properties.length})
          </h1>
        </div>
        <Link
          to="/admin/properties/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors self-start sm:self-end"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          Add Residence
        </Link>
      </div>

      {/* Controls */}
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
            placeholder="Search by title, city, or type..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {["all", "active", "draft"].map((st) => (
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

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-border bg-surface/60 text-[11px] font-mono uppercase tracking-wider text-muted">
                <th className="py-3 px-5">Residence</th>
                <th className="py-3 px-5">Type</th>
                <th className="py-3 px-5">Rate</th>
                <th className="py-3 px-5">Rating</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {paginated.map((prop) => (
                <tr key={prop.id} className="hover:bg-surface/40 transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={prop.images?.[0]}
                        alt={prop.name}
                        className="w-12 h-9 rounded-md object-cover border border-border shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-ink truncate max-w-[220px]">
                          {prop.name}
                        </div>
                        <div className="text-xs text-muted">
                          {prop.city}, {prop.country}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 capitalize text-xs font-mono text-muted">
                    {prop.type}
                  </td>
                  <td className="py-3.5 px-5 font-mono font-semibold text-ink tabular-nums">
                    {formatCurrency(prop.pricePerNight)}
                    <span className="text-xs font-normal text-muted">/nt</span>
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-ink tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                      {Number(prop.rating).toFixed(2)}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <button
                      type="button"
                      onClick={() => toggleStatus(prop)}
                      title="Click to toggle active/draft"
                      className="cursor-pointer"
                    >
                      <Badge variant={prop.status === "active" ? "success" : "warning"}>
                        {prop.status}
                      </Badge>
                    </button>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        to={`/properties/${prop.id}`}
                        title="View live page"
                        className="p-1.5 rounded-md border border-border text-muted hover:text-ink hover:bg-surface"
                      >
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </Link>
                      <Link
                        to={`/admin/properties/edit/${prop.id}`}
                        title="Edit residence"
                        className="p-1.5 rounded-md border border-border text-muted hover:text-accent hover:border-accent"
                      >
                        <Pencil className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(prop)}
                        title="Delete residence"
                        className="p-1.5 rounded-md border border-border text-muted hover:text-danger hover:border-danger cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        title="Delete residence?"
        subtitle={confirmDelete?.name}
      >
        <div className="space-y-5">
          <p className="text-sm text-muted">
            This will permanently remove <strong>{confirmDelete?.name}</strong> from the storefront catalog. You can always restore defaults using Reset Demo Data.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setConfirmDelete(null)}
              className="px-4 py-2 rounded-lg border border-border text-xs font-medium text-ink hover:bg-surface cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                deleteProperty(confirmDelete.id);
                setConfirmDelete(null);
              }}
              className="px-4 py-2 rounded-lg bg-danger text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              Delete Residence
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
