import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-5">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">Error 404</p>
      <h1 className="font-display text-4xl font-semibold text-ink">Page not found</h1>
      <p className="text-sm text-muted">
        The residence or page you requested does not exist in the SORA archive.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
        Return Home
      </Link>
    </div>
  );
}
