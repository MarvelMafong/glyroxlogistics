import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { FiCopy, FiShare2, FiDownload } from "react-icons/fi";
import ShipmentMap from "../../components/map/ShipmentMap.jsx";

function formatDT(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
}

export default function TrackShipment() {
  const [params] = useSearchParams();
  const tn = (params.get("tn") || "").trim();

  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [shipment, setShipment] = useState(null);
  const [events, setEvents] = useState([]);

  const pdfRef = useRef(null);

  const shareLink = useMemo(() => {
    const origin = window.location.origin;
    return tn ? `${origin}/track?tn=${encodeURIComponent(tn)}` : "";
  }, [tn]);

  useEffect(() => {
    let alive = true;

    async function load() {
      if (!tn) return;

      setBusy(true);
      setMsg("");
      setShipment(null);
      setEvents([]);

      const { data: s, error: se } = await supabase
        .from("shipments")
        .select("*")
        .eq("tracking_number", tn)
        .single();

      if (!alive) return;

      if (se || !s) {
        setBusy(false);
        setMsg("Shipment not found. Please check the tracking number.");
        return;
      }

      const { data: ev, error: ee } = await supabase
        .from("shipment_events")
        .select("*")
        .eq("shipment_id", s.id)
        .order("event_time", { ascending: true });

      if (!alive) return;

      setShipment(s);
      setEvents(ee ? [] : ev || []);
      setBusy(false);
    }

    load();
    return () => {
      alive = false;
    };
  }, [tn]);

  async function copyLink() {
    await navigator.clipboard.writeText(shareLink);
    setMsg("Link copied.");
    setTimeout(() => setMsg(""), 1500);
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({
        title: "Glyrox Shipment Tracking",
        text: `Track shipment ${tn}`,
        url: shareLink,
      });
    } else {
      await copyLink();
    }
  }

  async function downloadPDF() {
    if (!pdfRef.current) return;

    setMsg("Preparing PDF...");
    const canvas = await html2canvas(pdfRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
    });

    const img = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pw = pdf.internal.pageSize.getWidth();
    const ph = pdf.internal.pageSize.getHeight();
    const props = pdf.getImageProperties(img);

    const w = pw;
    const h = (props.height * w) / props.width;

    let left = h;
    let pos = 0;

    pdf.addImage(img, "PNG", 0, pos, w, h);
    left -= ph;

    while (left > 0) {
      pos -= ph;
      pdf.addPage();
      pdf.addImage(img, "PNG", 0, pos, w, h);
      left -= ph;
    }

    pdf.save(`${tn || "tracking"}.pdf`);
    setMsg("");
  }

  return (
    <>
      <Helmet>
        <title>Track Shipment | Glyrox</title>
      </Helmet>

      <main className="section">
        <div className="container">
          <div className="card" style={{ padding: 16 }}>
            <h1 style={{ margin: 0 }}>Track shipment</h1>
            <p className="small-muted" style={{ marginTop: 6 }}>
              Enter tracking number like <b>GLX-23904</b>
            </p>

            {!tn ? (
              <p className="small-muted" style={{ marginTop: 12 }}>
                No tracking number in the link. Use:{" "}
                <span style={{ fontFamily: "monospace" }}>/track?tn=GLX-23904</span>
              </p>
            ) : null}

            {msg ? (
              <p
                className="small-muted"
                style={{
                  marginTop: 10,
                  color: msg.toLowerCase().includes("not") ? "crimson" : "inherit",
                }}
              >
                {msg}
              </p>
            ) : null}
          </div>

          {busy ? (
            <div className="card" style={{ padding: 16, marginTop: 12 }}>
              Loading…
            </div>
          ) : null}

          {shipment ? (
            <>
              <div
                className="card"
                style={{
                  padding: 12,
                  marginTop: 12,
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <button className="btn btn-ghost" onClick={copyLink}>
                  <FiCopy /> Copy link
                </button>
                <button className="btn btn-ghost" onClick={share}>
                  <FiShare2 /> Share
                </button>
                <button className="btn btn-primary" onClick={downloadPDF}>
                  <FiDownload /> Download PDF
                </button>
              </div>

              <div ref={pdfRef} className="card" style={{ padding: 16, marginTop: 12, background: "#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 10,
                        border: "1px solid var(--line)",
                        display: "grid",
                        placeItems: "center",
                        fontWeight: 900,
                      }}
                    >
                      GLX
                    </div>
                    <div>
                      <div style={{ fontWeight: 900 }}>Glyrox Logistics</div>
                      <div className="small-muted">Tracking receipt</div>
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div className="small-muted">Tracking number</div>
                    <div style={{ fontSize: 18, fontWeight: 900 }}>{shipment.tracking_number}</div>
                  </div>
                </div>

                <hr style={{ border: "none", borderTop: "1px solid var(--line)", margin: "14px 0" }} />

                <div style={{ display: "grid", gap: 10 }}>
                  <div><b>Client:</b> {shipment.client_name || "—"}</div>
                  <div><b>Client email:</b> {shipment.client_email || "—"}</div>
                  <div><b>Client phone:</b> {shipment.phone || "—"}</div>
                  <div><b>Status:</b> {shipment.status || "—"}</div>
                  <div><b>Goods type:</b> {shipment.goods_type || "—"}</div>
                  <div><b>Origin:</b> {shipment.origin_text || "—"}</div>
                  <div><b>Destination:</b> {shipment.destination_text || "—"}</div>
                  <div><b>Note:</b> {shipment.note || "—"}</div>
                  <div><b>Created:</b> {formatDT(shipment.created_at)}</div>
                </div>

                <hr style={{ border: "none", borderTop: "1px solid var(--line)", margin: "14px 0" }} />

                <div>
                  <div style={{ fontWeight: 900, marginBottom: 10 }}>Timeline</div>
                  {events.length ? (
                    <div style={{ display: "grid", gap: 10 }}>
                      {[...events].slice().reverse().map((ev) => (
                        <div key={ev.id} style={{ border: "1px solid var(--line)", borderRadius: 10, padding: 10 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                            <b>{ev.status || "Update"}</b>
                            <span className="small-muted">{formatDT(ev.event_time)}</span>
                          </div>

                          {/* ✅ supports both DB field names */}
                          <div style={{ marginTop: 6 }}>{ev.location_text || ev.location || "—"}</div>

                          {(ev.message || ev.note) ? (
                            <div className="small-muted" style={{ marginTop: 6 }}>
                              {ev.message || ev.note}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="small-muted">No timeline yet.</p>
                  )}
                </div>

                <div className="small-muted" style={{ marginTop: 14 }}>
                  Tracking link: <span style={{ fontFamily: "monospace" }}>{shareLink}</span>
                </div>
              </div>

              <div className="card" style={{ padding: 16, marginTop: 12 }}>
                <h3 style={{ marginTop: 0 }}>Live map</h3>
                <p className="small-muted" style={{ marginTop: 6 }}>
                  This is simulated movement based on timeline updates.
                </p>
                <ShipmentMap shipment={shipment} events={events} />
              </div>
            </>
          ) : null}
        </div>
      </main>
    </>
  );
}
