import "./FinalCTA.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiShield, FiClock, FiMapPin } from "react-icons/fi";

export default function CTA() {
  return (
    <section className="cta section" id="ready">
      <div className="container">
        <motion.div
          className="ctaCard"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <div className="ctaTop">
            <div>
              <p className="ctaKicker">Ready</p>
              <h2 className="ctaTitle">
                Track smarter. Deliver with <span className="ctaAccent">confidence</span>.
              </h2>
              <p className="ctaSub">
                Glyrox delivers logistics with zero guesswork: live tracking, guaranteed timelines,
                 a sharp modern interface, responsive support, and fast pages that search engines can’t ignore.
              </p>
            </div>

            <div className="ctaBtns">
              {/* ✅ let it  Scroll to quote */}
              <button className="btn btn-primary" onClick={() => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                Request a quote <FiArrowRight />
              </button>

              {/* ✅ Scroll to hero */}
              <button className="btn btn-dark" onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })}  >
                Track shipment
              </button>
            </div>
          </div>

          <div className="ctaMini">
            <span><FiShield /> Secure handling</span>
            <span><FiClock /> Real-time updates</span>
            <span><FiMapPin /> US-based support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
