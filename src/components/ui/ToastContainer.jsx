import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

const ICONS = {
  success: CheckCircle2,
  warning: AlertTriangle,
  info: Info,
};

const ICON_COLORS = {
  success: "text-success",
  warning: "text-warning",
  info: "text-accent",
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || Info;
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 bg-card text-ink border border-border rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Icon
                className={`w-4 h-4 shrink-0 ${ICON_COLORS[toast.type] || "text-accent"}`}
                strokeWidth={1.75}
              />
              <span className="text-xs font-medium leading-snug">{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
