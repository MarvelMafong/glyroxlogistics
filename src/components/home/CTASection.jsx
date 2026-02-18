import "./CTASection.css";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CTASection() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    // Day 2 we connect this to DB or email service
    alert("Newsletter submission will be connected on Day 2.");
  }

  return (
    <section className="ctaSection">
      <div className="container">
        <motion.div
          className="ctaCard"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="ctaLeft">
            <p className="ctaKicker">Ready to move?</p>
            <h2 className="ctaTitle">
              Ship smarter with <span>Glyrox</span>
            </h2>
            <p className="ctaText">
              Track shipments, request freight quotes, and manage updates — all in one clean system.
            </p>

            <div className="ctaButtons">
              <button className="btn btn-dark" onClick={() => nav("/quote")}>
                Request a quote
              </button>
              <button className="btn btn-primary" onClick={() => nav("/track")}>
                Track shipment <FiArrowRight />
              </button>
            </div>
          </div>

          <div className="ctaRight">
            <p className="ctaNewsletterTitle">Logistics insights</p>
            <p className="small-muted">
              Short updates on tracking, freight, and delivery optimization.
            </p>

            <form className="ctaForm" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ctaInput"
              />
              <button className="btn btn-primary" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
