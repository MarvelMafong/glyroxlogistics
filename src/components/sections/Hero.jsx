import { FiSearch } from "react-icons/fi";
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function Hero() {
  const [text] = useTypewriter({
    words: [
      "Real-time shipment tracking",
      "Operational visibility",
      "Logistics control"
    ],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <section className="bg-[color:var(--navy)] text-white">
      <div className="container-page section-pad grid gap-10 lg:grid-cols-2 items-center">

        {/* LEFT */}
        <div>
          <div className="text-sm font-semibold text-[color:var(--orange)]">
            Enterprise logistics platform
          </div>

          <h1 className="mt-2 text-4xl md:text-5xl font-extrabold leading-tight">
            {text}
            <Cursor cursorStyle="|" />
          </h1>

          <p className="mt-4 text-white/70 max-w-xl">
            Glyrox gives logistics companies full shipment control and gives customers
            a secure, real-time tracking experience.
          </p>

          {/* Tracking */}
          <div className="mt-6 card p-4 flex gap-2">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="input pl-9"
                placeholder="GRX-XXXXXX"
              />
            </div>
            <button className="btn-primary">
              Track
            </button>
          </div>

          <div className="mt-2 text-xs text-white/60">
            Login required to view shipment details.
          </div>
        </div>

        {/* RIGHT — REAL VISUAL */}
        <div className="card p-5">
          <div className="text-sm font-bold">Shipment overview</div>

          <div className="mt-4 grid gap-3">
            <div className="card p-3 text-sm">
              Status: <strong>In Transit</strong>
            </div>
            <div className="card p-3 text-sm">
              Origin → Destination
            </div>
            <div className="card p-3 text-sm">
              Timeline updates & route simulation
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
