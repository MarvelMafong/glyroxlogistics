import "./StatsStrip.css";
import { motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiClock, FiMapPin, FiShield, FiTrendingUp } from "react-icons/fi";

function useCountUp(target, durationMs = 900) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let raf = 0;
    const start = performance.now();
    const from = 0;
    const to = Number(target) || 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (to - from) * eased);
      setValue(next);

      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, durationMs]);

  return { ref, value, inView };
}

const stats = [
  { label: "Tracking updates", value: 24, suffix: "/7", icon: FiClock },
  { label: "Operational coverage", value: 120, suffix: "+ hubs", icon: FiMapPin },
  { label: "Secure handling", value: 99, suffix: "%", icon: FiShield },
  { label: "Status accuracy", value: 992, suffix: "/1000", icon: FiTrendingUp },
];

export default function StatsStrip() {
  const list = useMemo(() => stats, []);

  return (
    <section className="statsSection">
      <div className="container">
        <div className="statsCard">
          <div className="statsHeader">
            <p className="statsKicker">Performance</p>
            <h2 className="statsTitle">Fast updates. Clear milestones. Real confidence.</h2>
            {/* removed bulky statsSub */}
          </div>

          <div className="statsGrid">
            {list.map((s, i) => (
              <StatItem key={s.label} item={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ item, index }) {
  const { ref, value, inView } = useCountUp(item.value, 900 + index * 120);
  const Icon = item.icon;

  const display =
    item.label === "Status accuracy"
      ? `${(value / 10).toFixed(1)}%`
      : `${value}${item.suffix || ""}`;

  return (
    <motion.article
      ref={ref}
      className="statItem"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      aria-label={item.label}
    >
      <div className="statTop">
        <div className="statIcon" aria-hidden="true">
          <Icon />
        </div>
        <span className={`statDot ${inView ? "on" : ""}`} aria-hidden="true" />
      </div>

      <p className="statValue">{display}</p>
      <p className="statLabel">{item.label}</p>
    </motion.article>
  );
}
