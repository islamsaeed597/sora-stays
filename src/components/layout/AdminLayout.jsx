import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  Users,
  CreditCard,
  ArrowLeft,
  Sun,
  Moon,
  RotateCcw,
  Menu,
  X,
  Plus,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import ToastContainer from "../ui/ToastContainer";

const NAV_ITEMS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/properties", label: "Residences", icon: Building2 },
  { to: "/admin/reservations", label: "Reservations", icon: CalendarCheck },
  { to: "/admin/customers", label: "Guests", icon: Users },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
];

export default function AdminLayout() {
  const { theme, toggleTheme, switchRole, resetDemoData, reservations } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const pendingCount = reservations.filter((r) => r.status === "pending").length;

  const handleReturnStorefront = () => {
    switchRole("guest");
    navigate("/");
  };

  const navClass = ({ isActive }) =>
    `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
      isActive
        ? "bg-accent-soft text-accent font-semibold"
        : "text-muted hover:text-ink hover:bg-surface"
    }`;

  return (
    <div className="min-h-screen flex bg-bg text-ink">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 space-y-6">
          <div className="flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="font-display text-lg font-bold tracking-wider text-ink">
                SORA
              </span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-surface border border-border text-muted">
                Admin
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-muted hover:text-ink cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>

          <Link
            to="/admin/properties/new"
            onClick={() => setSidebarOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-accent text-accent-fg text-xs font-semibold hover:bg-accent-hover transition-colors"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            Add Residence
          </Link>

          <nav className="space-y-1" aria-label="Admin navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={navClass}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                    {item.label}
                  </span>
                  {item.label === "Reservations" && pendingCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-warning-soft text-warning font-semibold tabular-nums">
                      {pendingCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-border space-y-2">
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-mono rounded-lg border border-border bg-surface text-muted hover:text-ink transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={handleReturnStorefront}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-border bg-card text-ink hover:border-accent transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
            Return to Storefront
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-bg/95 backdrop-blur-sm border-b border-border px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-lg border border-border bg-card text-ink cursor-pointer"
            >
              <Menu className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Operations Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg border border-border bg-card text-ink hover:bg-surface flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
            <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-border">
              <div className="w-8 h-8 rounded-full bg-accent-soft text-accent font-mono text-xs font-semibold flex items-center justify-center">
                CL
              </div>
              <div className="leading-tight">
                <div className="text-xs font-semibold text-ink">Clara Lindholm</div>
                <div className="text-[11px] text-muted">Portfolio Director</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
