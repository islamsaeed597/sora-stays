export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="py-16 px-6 text-center bg-surface border border-border rounded-xl">
      {Icon && (
        <div className="w-11 h-11 mx-auto mb-4 rounded-lg border border-border bg-card flex items-center justify-center text-muted">
          <Icon className="w-5 h-5" strokeWidth={1.6} />
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      {description && (
        <p className="text-sm text-muted max-w-md mx-auto mt-1.5">{description}</p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
