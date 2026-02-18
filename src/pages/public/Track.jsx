import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../../components/layout/Navbar.jsx";
import Footer from "../../components/layout/Footer.jsx";
import { supabase } from "../../lib/supabaseClient.js";
import "./Track.css";
import { FiSearch, FiAlertCircle, FiMapPin, FiClock } from "react-icons/fi";

function fmtDate(d) {
  try {
    return new Date(d).toLocaleString();
  } catch {
    return d;
  }
}

export default function Track() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("tn") || "";

  const [tn, setTn] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");

  const canonical = useMemo(() => `${window.location.origin}/track?tn=${encodeURIComponent(tn || "")}`, [tn]);

  const run = async (code) => {
    const clean = (code || "").trim().toUpperCase();
    if (!clean) {
      setErr("Enter a tracking number (e.g. GLX-12345).");
      setResult(null);
      return;
    }

    setErr("");
    setLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.rpc("get_public_tracking", { p_tracking: clean });
      if (error) throw error;

      setResult(data);
      if (!data?.found) setErr("No shipment found for that tracking number.");
      setParams({ tn: clean });
    } catch (e) {
      setErr(e?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initial) run(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Helmet>
        <title>Track Shipment | Glyrox</title>
        <meta name="description" content="Track your shipment in real time with Glyrox." />
        <link rel="canonical" href="/track" />
      </Helmet>

      <Navbar />

      <main className="section">
        <div className="container">
          <div className="trackHead">
            <div>
              <h1 className="trackTitle">Track your shipment</h1>
              <p className="small-muted trackSub">
                Enter your tracking number to see the latest status and full timeline.
              </p>
            </div>
            <Link className="trackBack" to="/">← Home</Link>
          </div>

          <div className="trackCard card">
            <div className="trackForm">
              <div className="trackInputWrap">
                <FiSearch className="trackIcon" />
                <input
                  className="trackInput"
                  value={tn}
                  onChange={(e) => setTn(e.target.value)}
                  placeholder="GLX-12345"
                  autoCapitalize="characters"
                />
              </div>

              <button className="btn btn-dark trackBtn" onClick={() => run(tn)} disabled={loading}>
                {loading ? "Searching..." : "Track"}
              </button>
            </div>

            {err && (
              <div className="trackError">
                <FiAlertCircle />
                <span>{err}</span>
              </div>
            )}
          </div>

          {/* RESULTS */}
          {result?.found && (
            <div className="trackGrid">
              <motion.div
                className="card trackSummary"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="trackBadgeRow">
                  <span className="trackBadge">{result.shipment.status}</span>
                  <span className="trackMini">Tracking: <b>{result.shipment.tracking_number}</b></span>
                </div>

                <div className="trackMetaRow">
                  <div className="trackMeta">
                    <FiMapPin />
                    <div>
                      <p className="trackLabel">Route</p>
                      <p className="trackValue">{result.shipment.origin} → {result.shipment.destination}</p>
                    </div>
                  </div>

                  <div className="trackMeta">
                    <FiClock />
                    <div>
                      <p className="trackLabel">ETA</p>
                      <p className="trackValue">{result.shipment.eta || "—"}</p>
                    </div>
                  </div>
                </div>

                <div className="trackLocation">
                  <p className="trackLabel">Current location</p>
                  <p className="trackValue">{result.shipment.current_location || "—"}</p>
                </div>

                <div className="trackSmallGrid">
                  <div className="trackSmall">
                    <p className="trackLabel">Type</p>
                    <p className="trackValue">{result.shipment.shipment_type || "—"}</p>
                  </div>
                  <div className="trackSmall">
                    <p className="trackLabel">Weight</p>
                    <p className="trackValue">{result.shipment.weight || "—"}</p>
                  </div>
                  <div className="trackSmall">
                    <p className="trackLabel">Qty</p>
                    <p className="trackValue">{result.shipment.quantity ?? "—"}</p>
                  </div>
                </div>

                <p className="trackHint small-muted">
                  Share this tracking link: <span className="trackLink">{canonical}</span>
                </p>
              </motion.div>

              <motion.div
                className="card trackTimeline"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
              >
                <h2 className="trackTimelineTitle">Timeline</h2>

                <div className="timelineList">
                  {result.events?.length ? (
                    result.events.map((ev, i) => (
                      <div key={`${ev.created_at}-${i}`} className="timelineItem">
                        <div className="timelineDot" />
                        <div className="timelineBody">
                          <div className="timelineTop">
                            <p className="timelineStatus">{ev.status || "Update"}</p>
                            <p className="timelineTime">{fmtDate(ev.created_at)}</p>
                          </div>
                          {ev.location && <p className="timelineLoc">{ev.location}</p>}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="small-muted">No timeline events yet.</p>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
