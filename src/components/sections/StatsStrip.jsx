export default function StatsStrip() {
  return (
    <section className="border-b">
      <div className="container-page grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
        <Stat title="Shipments" value="Active & Delivered" />
        <Stat title="Updates" value="Real-time" />
        <Stat title="Access" value="Role-based" />
        <Stat title="Tracking" value="Timeline + Map" />
      </div>
    </section>
  );
}

function Stat({ title, value }) {
  return (
    <div>
      <div className="text-sm muted">{title}</div>
      <div className="font-extrabold">{value}</div>
    </div>
  );
}
