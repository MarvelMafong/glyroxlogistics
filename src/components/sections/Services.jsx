
import logo from "../../assets/images/logo.webp";


export default function Services() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page">

        <div className="max-w-2xl">
          <div className="text-sm font-semibold text-[color:var(--orange)]">
            Platform capabilities
          </div>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">
            Built for real logistics operations
          </h2>
          <p className="mt-3 muted">
            Glyrox is designed to be operated by logistics companies and trusted by customers.
            Every feature supports real shipment workflows.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <ServiceCard
            image={truck}
            title="Road freight tracking"
            desc="Track goods transported by road with real-time status updates, locations, and delivery progress."
          />

          <ServiceCard
            image={port}
            title="Sea cargo visibility"
            desc="Monitor sea shipments with structured timelines, customs checkpoints, and arrival milestones."
          />

          <ServiceCard
            image={warehouse}
            title="Operational control"
            desc="Admins manage shipments, update statuses, and control visibility from a single dashboard."
          />
        </div>

      </div>
    </section>
  );
}

function ServiceCard({ image, title, desc }) {
  return (
    <div className="card overflow-hidden">
      <div className="h-40 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5">
        <div className="font-extrabold">{title}</div>
        <p className="mt-2 text-sm muted">{desc}</p>
      </div>
    </div>
  );
}
