export default function Trust() {
  return (
    <section className="section-pad bg-[color:var(--surface)]">
      <div className="container-page grid gap-10 lg:grid-cols-2 items-center">

        <div>
          <div className="text-sm font-semibold text-[color:var(--orange)]">
            Trust & security
          </div>

          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">
            Control, clarity, and accountability
          </h2>

          <p className="mt-4 muted max-w-xl">
            Glyrox enforces strict access control. Customers only see their shipments.
            Admins control everything. All updates are timestamped and permanent.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            <li>• Role-based access (Admin vs User)</li>
            <li>• Immutable shipment history</li>
            <li>• Real-time updates & notifications</li>
            <li>• Secure authentication</li>
          </ul>
        </div>

        <div className="grid gap-4">
          <div className="card p-5">
            <div className="text-sm muted">Admin dashboard</div>
            <div className="mt-1 font-bold">
              Full operational control
            </div>
          </div>

          <div className="card p-5">
            <div className="text-sm muted">User dashboard</div>
            <div className="mt-1 font-bold">
              Shipment timeline & route view
            </div>
          </div>

          <div className="card p-5">
            <div className="text-sm muted">System behavior</div>
            <div className="mt-1 font-bold">
              Instant synchronization
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
