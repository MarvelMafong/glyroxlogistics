import "./Process.css";
import { motion } from "framer-motion";

export default function Process() {
  const steps = [
    "Request a quote",
    "We coordinate shipment",
    "Track in real-time",
    "Safe delivery"
  ];

  return (
    <section className="section process">
      <div className="container">
        <h2 className="sectionTitle">Our Process</h2>

        <div className="processGrid">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.04 }}
              className="processStep"
            >
              <div className="circle">{i + 1}</div>
              <p>{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
