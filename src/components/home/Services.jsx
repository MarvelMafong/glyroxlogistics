import "./Services.css";
import { motion } from "framer-motion";
import {
  FiTruck,
  FiGlobe,
  FiPackage,
  FiShield,
  FiClock,
  FiMapPin,
  FiArrowRight,
  FiCheckCircle,
  FiTrendingUp,
  FiHeadphones,
  FiClipboard,
  FiZap,
  FiLayers,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Freight forwarding",
    desc: "Air, ocean, and land coordination with clear milestones and proactive updates.",
    icon: FiGlobe,
    pills: ["Air / Ocean / Land", "Proactive updates"],
    pillIcons: [FiLayers, FiTrendingUp],
  },
  {
    title: "Express delivery",
    desc: "Fast movement for time-sensitive shipments with tracking you can trust.",
    icon: FiClock,
    pills: ["Priority routing", "Fast dispatch"],
    pillIcons: [FiZap, FiCheckCircle],
  },
  {
    title: "Shipment tracking",
    desc: "Public tracking that looks premium — status timeline + support when needed.",
    icon: FiMapPin,
    pills: ["Live timeline", "Client-friendly view"],
    pillIcons: [FiClipboard, FiCheckCircle],
  },
  {
    title: "Warehousing",
    desc: "Secure handling, storage, consolidation and dispatch planning.",
    icon: FiPackage,
    pills: ["Storage & consolidation", "Inventory visibility"],
    pillIcons: [FiLayers, FiTrendingUp],
  },
  {
    title: "Secure handling",
    desc: "Compliance-first operations with secure checks and clean documentation.",
    icon: FiShield,
    pills: ["Secure checks", "Compliance-first"],
    pillIcons: [FiCheckCircle, FiClipboard],
  },
  {
    title: "Ground logistics",
    desc: "Last-mile and regional movement with reliable ETAs and visibility.",
    icon: FiTruck,
    pills: ["Reliable ETAs", "Support when needed"],
    pillIcons: [FiTrendingUp, FiHeadphones],
  },
];

export default function Services() {
  return (
    <section className="servicesSection" id="services">
      <div className="container">
        <div className="servicesTop">
          <div className="servicesTopLeft">
            <p className="servicesKicker">Services</p>
            <h2 className="servicesTitle">Everything you need for modern logistics</h2>
          </div>

          <div className="servicesTopCtas">
            {/* ✅ let it Scroll to hero */}
            <button className="btn btn-dark servicesBtn" onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              Track shipment <FiArrowRight />
            </button>

            {/* ✅ Scroll to quote */}
            <button className="btn btn-primary servicesBtn" onClick={() => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              Request a quote <FiArrowRight />
            </button>
          </div>
        </div>

        <div className="servicesGrid">
          {services.map((s, i) => {
            const Icon = s.icon;
            const PillIconA = s.pillIcons?.[0];
            const PillIconB = s.pillIcons?.[1];

            return (
              <motion.article
                key={s.title}
                className="serviceCard"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
              >
                <div className="serviceIcon">
                  <Icon />
                </div>

                <h3 className="serviceTitle">{s.title}</h3>
                <p className="serviceDesc">{s.desc}</p>

                <div className="serviceFooter">
                  <span className="serviceMeta">
                    {PillIconA ? <PillIconA /> : null}
                    {s.pills?.[0] || "Reliable service"}
                  </span>

                  <span className="serviceMeta">
                    {PillIconB ? <PillIconB /> : null}
                    {s.pills?.[1] || "US-based support"}
                  </span>
                </div>

                <span className="serviceGlow" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
