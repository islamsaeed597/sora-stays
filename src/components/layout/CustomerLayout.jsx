import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Sun,
  Moon,
  Heart,
  Briefcase,
  LayoutDashboard,
  Menu,
  X,
  RotateCcw,
  User,
  Scale,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import CompareBar from "../property/CompareBar";
import ToastContainer from "../ui/ToastContainer";

export default function CustomerLayout() {
  const {
    theme,
    toggleTheme,
    wishlist,
    compareIds,
    user,
    switchRole,
    resetDemoData,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? "text-ink font-semibold" : "text-muted hover:text-ink"
    }`;

  const handleOpenAdmin = () => {
    switchRole("admin");
    navigate("/admin");
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      {/* Sticky Editorial Navbar */}
      <header className="sticky top-0 z-30 bg-bg/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="font-display text-xl font-bold tracking-wider text-ink">
              SORA
            </span>
          </Link>

          {/* Primary Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/properties" className={navLinkClass}>
              Residences
            </NavLink>
            <NavLink to="/wishlist" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                Saved
                {wishlist.length > 0 && (
                  <span className="px-1.5 py-0.2 text-[10px] font-mono rounded bg-accent-soft text-accent font-semibold tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </span>
            </NavLink>
            <NavLink to="/compare" className={navLinkClass}>
              <span className="inline-flex items-center gap-1.5">
                Compare
                {compareIds.length > 0 && (
                  <span className="px-1.5 py-0.2 text-[10px] font-mono rounded bg-surface border border-border text-ink tabular-nums">
                    {compareIds.length}
                  </span>
                )}
              </span>
            </NavLink>
            <NavLink to="/trips" className={navLinkClass}>
              My Trips
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              Philosophy
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Concierge
            </NavLink>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="w-9 h-9 rounded-lg border border-border bg-card text-ink hover:bg-surface flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenAdmin}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-medium rounded-lg border border-border bg-surface text-ink hover:border-accent transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
              Admin Portal
            </button>

            <Link
              to="/auth"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors"
            >
              <User className="w-3.5 h-3.5" strokeWidth={1.9} />
              {user ? user.name.split(" ")[0] : "Sign In"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-ink cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" strokeWidth={1.8} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-card px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5">
              <Link to="/properties" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
                Residences
              </Link>
              <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Heart className="w-4 h-4 text-accent" strokeWidth={1.75} /> Saved
                </span>
                <span className="font-mono text-xs text-muted">{wishlist.length}</span>
              </Link>
              <Link to="/compare" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Scale className="w-4 h-4 text-accent" strokeWidth={1.75} /> Compare
                </span>
                <span className="font-mono text-xs text-muted">{compareIds.length}/3</span>
              </Link>
              <Link to="/trips" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-accent" strokeWidth={1.75} /> My Trips
              </Link>
              <Link to="/about" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
                Philosophy
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-sm font-medium py-1">
                Concierge
              </Link>
            </div>
            <div className="pt-3 border-t border-border flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenAdmin}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono font-medium rounded-lg border border-border bg-surface text-ink"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
                Admin Portal
              </button>
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg"
              >
                {user ? user.name.split(" ")[0] : "Sign In"}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-border bg-surface mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span className="font-display text-lg font-bold tracking-wider text-ink">
                  SORA
                </span>
              </div>
              <p className="text-sm text-muted max-w-sm leading-relaxed">
                A curated collection of architectural residences across Europe, Japan, and North America — designed for unhurried living.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Explore
              </p>
              <ul className="space-y-2 text-sm text-ink">
                <li><Link to="/properties" className="hover:text-accent transition-colors">All Residences</Link></li>
                <li><Link to="/wishlist" className="hover:text-accent transition-colors">Saved Wishlist</Link></li>
                <li><Link to="/compare" className="hover:text-accent transition-colors">Compare Stays</Link></li>
                <li><Link to="/trips" className="hover:text-accent transition-colors">My Trips</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Company
              </p>
              <ul className="space-y-2 text-sm text-ink">
                <li><Link to="/about" className="hover:text-accent transition-colors">Philosophy</Link></li>
                <li><Link to="/contact" className="hover:text-accent transition-colors">Concierge Desk</Link></li>
                <li>
                  <button
                    type="button"
                    onClick={handleOpenAdmin}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    Host / Admin Portal
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Interactive Demo Controls
              </p>
              <p className="text-xs text-muted leading-relaxed">
                All bookings, reviews, wishlists, and admin edits persist in your browser via localStorage.
              </p>
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border border-border bg-card text-ink hover:border-accent transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-accent" strokeWidth={1.8} />
                Reset Demo Data
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <p>© {new Date().getFullYear()} SORA Hospitality. Curated Architectural Stays.</p>
            <p className="font-mono">Pure Snow &amp; Petrol Teal Edition</p>
          </div>
        </div>
      </footer>

      <CompareBar />
      <ToastContainer />
    </div>
  );
}
