import "./Hero.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { FiSearch, FiArrowRight } from "react-icons/fi";

function normalizeTracking(input) {
  const raw = (input || "").trim().toUpperCase();
  if (!raw) return "";
  const first = raw.split("/")[0].trim();
  return first;
}

export default function Hero() {
  const nav = useNavigate();
  const [tracking, setTracking] = useState("");

  // ✅ typing animation for "Fast, Clear, Reliable"
  const fullTyped = "Fast, Clear, Reliable";
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(fullTyped.slice(0, i));
      if (i >= fullTyped.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, []);

  const placeholder = useMemo(
    () => "Enter tracking number (e.g. GLX-12345)",
    []
  );

  function goTrack(e) {
    e.preventDefault();
    const t = normalizeTracking(tracking);
    if (!t) return;
    nav(`/track?tn=${encodeURIComponent(t)}`);
  }

  return (
    // ✅ ID for scroll  give code to make it scroll to home section when clicked.
    
    <section  className="hero" id="home">
      <div className="container heroGrid" id="hero">
        <motion.div
          className="heroLeft"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="badge">Modern tracking • US based operations</div>

          <h1 className="heroTitle">
            Logistics cargo & shipment tracking.{" "}
            <span className="heroAccent">{typed || "Fast, Clear, Reliable"}</span>.
          </h1>

          <p className="heroSub">
            Track parcels, containers, and freight with real-time status updates,
            clean timelines, and support that replies.
          </p>

          <form className="trackBar" onSubmit={goTrack}>
            <div className="trackIcon" aria-hidden="true">
              <FiSearch />
            </div>

            <input
              className="input trackInput"
              placeholder={placeholder}
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              autoCapitalize="characters"
              spellCheck={false}
            />

            <button className="btn btn-primary trackBtn" type="submit">
              Track now <FiArrowRight />
            </button>
          </form>

          {/* let the button scroll to quote */}
          <div className="heroCtas"> 
            <button className="btn btn-dark" onClick={() => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              Request a quote
            </button>
            {/* ✅ better contrast */}
            <button className="btn ghost heroSupportBtn" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              Talk to support
            </button>
          </div>

          <div className="heroMini">
            <span>✔ Transparent updates</span>
            <span>✔ No guessing</span>
            <span>✔ Secure handling</span>
          </div>
        </motion.div>

        <motion.div
          className="heroVisual"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="visualCard">
            <div className="visualHeroImgWrap" aria-hidden="true">
              <img className="visualHeroImg" src="/hero.webp" alt="" />
              <div className="visualHeroOverlay" />
            </div>

            <div className="visualTop">
              <div className="visualTag">On-time delivery</div>
            </div>

            <div className="visualBottom">
              <div className="stat">
                <p className="statNum">24/7</p>
                <p className="statText">Shipment updates</p>
              </div>
              <div className="stat">
                <p className="statNum">99.2%</p>
                <p className="statText">Tracking accuracy</p>
              </div>
              <div className="stat">
                <p className="statNum">US</p>
                <p className="statText">Based support</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="heroWave" />
    </section>
  );
}
