export default function EmptyState({ title, subtitle, action }) {
  return (
    <div className="card p-8 text-center">
      <div className="text-lg font-extrabold">{title}</div>
      <div className="mt-2 text-sm muted">{subtitle}</div>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
