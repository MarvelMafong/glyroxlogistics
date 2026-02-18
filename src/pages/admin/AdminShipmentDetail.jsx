// src/pages/admin/AdminShipmentDetail.jsx
import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import {
  FiArrowLeft,
  FiCopy,
  FiDownload,
  FiEdit2,
  FiMap,
  FiRefreshCw,
  FiSave,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import ShipmentMapSafe from "../../components/map/ShipmentMapSafe.jsx";
import LocationSearchInput from "../../components/map/LocationSearchInput.jsx";

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

function formatDT(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
}

function splitCityState(label) {
  if (!label) return { city: "", state: "" };
  const parts = label
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const city = parts[0] || "";
  const state = parts[2] ? parts[2] : parts[1] || "";
  return { city, state };
}

export default function AdminShipmentDetail() {
  const { id } = useParams();
  const nav = useNavigate();

  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const [shipment, setShipment] = useState(null);
  const [events, setEvents] = useState([]);

  const [editMode, setEditMode] = useState(false);

  const [edit, setEdit] = useState({
    status: "In transit",
    goods_type: "",
    note: "",
    phone: "",
    client_name: "",
    client_email: "",
    origin_city: "",
    origin_state: "",
    destination_city: "",
    destination_state: "",
  });

  const [originPick, setOriginPick] = useState(null);
  const [destPick, setDestPick] = useState(null);

  const [tab, setTab] = useState("details"); // details | map

  const pdfRef = useRef(null);

  const publicTrackLink = useMemo(() => {
    const origin = window.location.origin;
    const tn = shipment?.tracking_number;
    return tn ? `${origin}/track?tn=${encodeURIComponent(tn)}` : "";
  }, [shipment?.tracking_number]);

  async function load() {
    setBusy(true);
    setErr("");
    setMsg("");

    const { data: s, error: se } = await supabase
      .from("shipments")
      .select("*")
      .eq("id", id)
      .single();

    if (se || !s) {
      setBusy(false);
      setErr(se?.message || "Shipment not found.");
      return;
    }

    const { data: ev, error: ee } = await supabase
      .from("shipment_events")
      .select("*")
      .eq("shipment_id", s.id)
      .order("event_time", { ascending: true });

    setShipment(s);
    setEvents(ee ? [] : ev || []);

    setEdit({
      status: s.status || "In transit",
      goods_type: s.goods_type || "",
      note: s.note || "",
      phone: s.phone || "",
      client_name: s.client_name || "",
      client_email: s.client_email || "",
      origin_city: s.origin_city || "",
      origin_state: s.origin_state || "",
      destination_city: s.destination_city || "",
      destination_state: s.destination_state || "",
    });

    setOriginPick(null);
    setDestPick(null);

    setBusy(false);
  }

  useEffect(() => {
    load();
  }, [id]);

  async function copyLink() {
    if (!publicTrackLink) return;
    await navigator.clipboard.writeText(publicTrackLink);
    setMsg("Tracking link copied.");
    setTimeout(() => setMsg(""), 1400);
  }

  async function downloadPDF() {
    if (!pdfRef.current) return;

    setMsg("Preparing PDF…");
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

    pdf.save(`${shipment?.tracking_number || "shipment"}.pdf`);
    setMsg("");
  }

  async function saveEdits() {
    setErr("");
    setMsg("");

    let next = { ...edit };

    if (originPick?.label) {
      const { city, state } = splitCityState(originPick.label);
      next.origin_city = city || next.origin_city;
      next.origin_state = state || next.origin_state;
    }
    if (destPick?.label) {
      const { city, state } = splitCityState(destPick.label);
      next.destination_city = city || next.destination_city;
      next.destination_state = state || next.destination_state;
    }

    const payload = {
      status: (next.status || "").trim(),
      goods_type: (next.goods_type || "").trim(),
      note: (next.note || "").trim(),
      phone: (next.phone || "").trim(),
      client_name: (next.client_name || "").trim(),
      client_email: (next.client_email || "").trim(),
      origin_city: (next.origin_city || "").trim(),
      origin_state: (next.origin_state || "").trim(),
      destination_city: (next.destination_city || "").trim(),
      destination_state: (next.destination_state || "").trim(),
    };

    const { error } = await supabase
      .from("shipments")
      .update(payload)
      .eq("id", id);

    if (error) {
      setErr(error.message);
      return;
    }

    setMsg("Saved.");
    setTimeout(() => setMsg(""), 1200);
    setEditMode(false);
    await load();
  }

  async function deleteShipment() {
    const ok = window.confirm("Delete this shipment? This cannot be undone.");
    if (!ok) return;

    const { error } = await supabase
      .from("shipments")
      .delete()
      .eq("id", id);
    if (error) {
      setErr(error.message);
      return;
    }
    nav(`${ADMIN_BASE}/app/shipments`);
  }

  if (busy) {
    return (
      <div className="card adminCardPad">
        <div style={{ fontWeight: 900 }}>Loading shipment…</div>
        <div className="muted small">Please wait.</div>
      </div>
    );
  }

  if (err && !shipment) {
    return (
      <div className="card adminCardPad">
        <div style={{ fontWeight: 900, color: "crimson" }}>Error</div>
        <div className="muted" style={{ marginTop: 6 }}>
          {err}
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <Link className="btn btn-ghost" to={`${ADMIN_BASE}/app/shipments`}>
            <FiArrowLeft /> Back to shipments
          </Link>
          <button className="btn btn-ghost" onClick={load} type="button">
            <FiRefreshCw /> Retry
          </button>
        </div>
      </div>
    );
  }

  const routeText =
    (shipment?.origin_city || "—") +
    (shipment?.origin_state ? `, ${shipment.origin_state}` : "") +
    " → " +
    (shipment?.destination_city || "—") +
    (shipment?.destination_state ? `, ${shipment.destination_state}` : "");

  const hasCoords =
    shipment &&
    shipment.origin_lat != null &&
    shipment.origin_lng != null &&
    shipment.destination_lat != null &&
    shipment.destination_lng != null;

  return (
    <>
      <Helmet>
        <title>{shipment?.tracking_number || "Shipment"} | Glyrox Admin</title>
      </Helmet>

      {/* HEADER */}
      <div className="adminPageHead" style={{ alignItems: "flex-start" }}>
        <div>
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Link className="btn btn-ghost" to={`${ADMIN_BASE}/app/shipments`}>
              <FiArrowLeft /> Back
            </Link>
            <div style={{ fontSize: 26, fontWeight: 950 }}>
              {shipment.tracking_number}
            </div>
          </div>

          <div className="muted small" style={{ marginTop: 6 }}>
            Public tracking link:{" "}
            <a href={publicTrackLink} target="_blank" rel="noreferrer">
              {publicTrackLink}
            </a>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn btn-ghost" onClick={copyLink} type="button">
            <FiCopy /> Copy link
          </button>

          <button
            className="btn btn-ghost"
            onClick={downloadPDF}
            type="button"
          >
            <FiDownload /> Download PDF
          </button>

          {!editMode ? (
            <button
              className="btn btn-primary"
              onClick={() => setEditMode(true)}
              type="button"
            >
              <FiEdit2 /> Edit
            </button>
          ) : (
            <>
              <button
                className="btn btn-primary"
                onClick={saveEdits}
                type="button"
              >
                <FiSave /> Save
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => setEditMode(false)}
                type="button"
              >
                <FiX /> Cancel
              </button>
            </>
          )}

          <button
            className="btn btn-ghost"
            onClick={deleteShipment}
            type="button"
            style={{ color: "crimson" }}
          >
            <FiTrash2 /> Delete
          </button>
        </div>
      </div>

      {msg ? (
        <div
          className="card adminCardPad"
          style={{
            borderColor: "rgba(0,160,90,.25)",
            background: "rgba(0,160,90,.06)",
          }}
        >
          {msg}
        </div>
      ) : null}

      {/* Tabs */}
      <div
        className="card adminCardPad"
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <button
          className={`tab ${tab === "details" ? "active" : ""}`}
          onClick={() => setTab("details")}
          type="button"
        >
          Details
        </button>
        <button
          className={`tab ${tab === "map" ? "active" : ""}`}
          onClick={() => setTab("map")}
          type="button"
        >
          <FiMap /> Map
        </button>
        <button
          className="btn btn-ghost"
          onClick={load}
          type="button"
          style={{ marginLeft: "auto" }}
        >
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {/* DETAILS VIEW */}
      {tab === "details" ? (
        <>
          <div className="card adminCardPad">
            <h3 style={{ marginTop: 0 }}>Shipment details</h3>

            <div style={{ display: "grid", gap: 8 }}>
              <div>
                <b>Client:</b> {shipment.client_name || "—"}
              </div>
              <div>
                <b>Email:</b> {shipment.client_email || "—"}
              </div>
              <div>
                <b>Phone:</b> {shipment.phone || "—"}
              </div>
              <div>
                <b>Status:</b> {shipment.status || "—"}
              </div>
              <div>
                <b>Cargo type:</b> {shipment.goods_type || "—"}
              </div>
              <div>
                <b>Route:</b> {routeText}
              </div>
              <div>
                <b>Note:</b> {shipment.note || "—"}
              </div>
              <div className="muted small">
                <b>Created:</b> {formatDT(shipment.created_at)}
              </div>
            </div>
          </div>

          {editMode ? (
            <div className="card adminCardPad">
              <h3 style={{ marginTop: 0 }}>Edit shipment</h3>

              <div className="adminFormOneCol">
                <div className="adminField">
                  <label>Client name</label>
                  <input
                    className="input"
                    value={edit.client_name}
                    onChange={(e) =>
                      setEdit((p) => ({ ...p, client_name: e.target.value }))
                    }
                  />
                </div>

                <div className="adminField">
                  <label>Client email</label>
                  <input
                    className="input"
                    value={edit.client_email}
                    onChange={(e) =>
                      setEdit((p) => ({ ...p, client_email: e.target.value }))
                    }
                  />
                </div>

                <div className="adminField">
                  <label>Client phone</label>
                  <input
                    className="input"
                    value={edit.phone}
                    onChange={(e) =>
                      setEdit((p) => ({ ...p, phone: e.target.value }))
                    }
                  />
                </div>

                <div className="adminField">
                  <label>Cargo type</label>
                  <input
                    className="input"
                    value={edit.goods_type}
                    onChange={(e) =>
                      setEdit((p) => ({ ...p, goods_type: e.target.value }))
                    }
                  />
                </div>

                <div className="adminField">
                  <label>Status</label>
                  <select
                    className="input"
                    value={edit.status}
                    onChange={(e) =>
                      setEdit((p) => ({ ...p, status: e.target.value }))
                    }
                  >
                    <option>In transit</option>
                    <option>Pending</option>
                    <option>Delivered</option>
                    <option>Exception</option>
                  </select>
                </div>

                <LocationSearchInput
                  label="Origin (type and pick from suggestions)"
                  placeholder="e.g. Bamenda, Cameroon…"
                  valueText={originPick?.label || edit.origin_city}
                  onPick={(p) => {
                    setOriginPick(p);
                    if (p?.label) {
                      const { city, state } = splitCityState(p.label);
                      setEdit((x) => ({
                        ...x,
                        origin_city: city,
                        origin_state: state,
                      }));
                    }
                  }}
                />

                <LocationSearchInput
                  label="Destination (type and pick from suggestions)"
                  placeholder="e.g. Douala, Cameroon…"
                  valueText={destPick?.label || edit.destination_city}
                  onPick={(p) => {
                    setDestPick(p);
                    if (p?.label) {
                      const { city, state } = splitCityState(p.label);
                      setEdit((x) => ({
                        ...x,
                        destination_city: city,
                        destination_state: state,
                      }));
                    }
                  }}
                />

                <div className="adminField">
                  <label>Note</label>
                  <textarea
                    className="input"
                    rows={4}
                    value={edit.note}
                    onChange={(e) =>
                      setEdit((p) => ({ ...p, note: e.target.value }))
                    }
                  />
                </div>

                {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
              </div>
            </div>
          ) : null}

          {/* PDF AREA */}
          <div
            ref={pdfRef}
            className="card adminCardPad"
            style={{ background: "#fff" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    border: "1px solid var(--a-line)",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 900,
                  }}
                >
                  GLX
                </div>
                <div>
                  <div style={{ fontWeight: 900 }}>Glyrox Logistics</div>
                  <div className="muted small">Shipment summary</div>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div className="muted small">Tracking number</div>
                <div style={{ fontSize: 18, fontWeight: 950 }}>
                  {shipment.tracking_number}
                </div>
              </div>
            </div>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid var(--a-line)",
                margin: "14px 0",
              }}
            />

            <div style={{ display: "grid", gap: 8 }}>
              <div>
                <b>Client:</b> {shipment.client_name || "—"}
              </div>
              <div>
                <b>Client email:</b> {shipment.client_email || "—"}
              </div>
              <div>
                <b>Client phone:</b> {shipment.phone || "—"}
              </div>
              <div>
                <b>Status:</b> {shipment.status || "—"}
              </div>
              <div>
                <b>Cargo type:</b> {shipment.goods_type || "—"}
              </div>
              <div>
                <b>Route:</b> {routeText}
              </div>
              <div>
                <b>Note:</b> {shipment.note || "—"}
              </div>
              <div className="muted small" style={{ marginTop: 10 }}>
                Tracking link:{" "}
                <span style={{ fontFamily: "monospace" }}>
                  {publicTrackLink}
                </span>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* MAP VIEW */}
      {tab === "map" ? (
        <div className="card adminCardPad">
          <h3 style={{ marginTop: 0 }}>Map</h3>
          {hasCoords ? (
            <ShipmentMapSafe shipment={shipment} events={events} />
          ) : (
            <p className="small-muted" style={{ marginTop: 6 }}>
              Map unavailable: missing origin or destination coordinates.
            </p>
          )}
        </div>
      ) : null}
    </>
  );
}
