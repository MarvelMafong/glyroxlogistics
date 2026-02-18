import "./ProcessSteps.css";
import { motion } from "framer-motion";
import { FiBox, FiTruck, FiGlobe, FiCheckCircle } from "react-icons/fi";

const steps = [
  {
    num: "01",
    title: "Shipment created",
    text: "We receive the shipment details and generate a tracking number.",
    icon: FiBox,
  },
  {
    num: "02",
    title: "In transit updates",
    text: "Movement milestones update automatically as the shipment progresses.",
    icon: FiTruck,
  },
  {
    num: "03",
    title: "Customs & clearance",
    text: "Documentation checkpoints keep your shipment status clear and accurate.",
    icon: FiGlobe,
  },
  {
    num: "04",
    title: "Delivered & confirmed",
    text: "Final delivery confirmation with a clean timeline and proof status.",
    icon: FiCheckCircle,
  },
];

export default function ProcessSteps() {
  return (
    <section className="processSection" id="process">
      <div className="container">
        <motion.div
          className="processHeader"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="processKicker">How it works</p>
          <h2 className="processTitle">A simple tracking process you can trust</h2>
          <p className="processSub">
            Clear milestones, clean updates, and a timeline that actually makes sense.
          </p>
        </motion.div>

        <div className="processGrid">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.num}
                className="processCard"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <div className="processTop">
                  <div className="processIcon">
                    <Icon />
                  </div>
                  <div className="processNum">{s.num}</div>
                </div>

                <h3 className="processH3">{s.title}</h3>
                <p className="processP">{s.text}</p>

                <div className="processLine" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
