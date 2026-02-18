import "./Stats.css";
import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { number: "25K+", label: "Shipments delivered" },
    { number: "98%", label: "On-time rate" },
    { number: "15+", label: "Years experience" },
    { number: "24/7", label: "Support availability" },
  ];

  return (
    <section className="stats">
      <div className="container statsGrid">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="statBox"
          >
            <h3>{s.number}</h3>
            <p>{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
