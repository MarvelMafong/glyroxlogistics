import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";
import { generateTrackingNumber, buildPublicTrackingUrl } from "../../lib/tracking.js";
import { FiMail, FiSave, FiCopy } from "react-icons/fi";

const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

const STATUS_OPTIONS = ["Created", "Picked up", "In transit", "At facility", "Out for delivery", "Delivered", "Delayed"];

export default function AdminCreateShipment() {
  const nav = useNavigate();

  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const [trackingNumber, setTrackingNumber] = useState(() => generateTrackingNumber());

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");

  const [cargoType, setCargoType] = useState("General cargo");
  const [status, setStatus] = useState("Created");

  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");

  const [eta, setEta] = useState("");
  const [notes, setNotes] = useState("");

  // first event (one clean event to start)
  const [eventLocation, setEventLocation] = useState("");
  const [eventMessage, setEventMessage] = useState("Shipment created.");
  const [eventTime, setEventTime] = useState(() => new Date().toISOString().slice(0, 16)); // yyyy-mm-ddThh:mm

  const publicLink = useMemo(() => buildPublicTrackingUrl(trackingNumber), [trackingNumber]);

  async function copyLink() {
    await navigator.clipboard.writeText(publicLink);
    setMsg("Tracking link copied.");
    setTimeout(() => setMsg(""), 1500);
  }

  function regen() {
    setTrackingNumber(generateTrackingNumber());
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");

    const cn = clientName.trim();
    const ce = clientEmail.trim();
    const o = origin.trim();
    const d = destination.trim();

    if (!cn || !ce || !o || !d) {
      setMsg("Please fill client name, client email, origin and destination.");
      return;
    }

    setBusy(true);

    // 1) Insert shipment
    const { data: shipment, error: shipErr } = await supabase
      .from("shipments")
      .insert([
        {
          tracking_number: trackingNumber,
          client_name: cn,
          client_email: ce,
          client_phone: clientPhone.trim() || null,
          cargo_type: cargoType,
          status,
          origin_text: o,
          destination_text: d,
          eta: eta ? new Date(eta).toISOString() : null,
          notes: notes.trim() || null,
        },
      ])
      .select("*")
      .single();

    if (shipErr || !shipment) {
      setBusy(false);
      setMsg(shipErr?.message || "Failed to create shipment.");
      return;
    }

    // 2) Insert first event (optional but recommended)
    const { error: eventErr } = await supabase.from("shipment_events").insert([
      {
        shipment_id: shipment.id,
        event_time: eventTime ? new Date(eventTime).toISOString() : new Date().toISOString(),
        location: (eventLocation || origin).trim(),
        status,
        message: eventMessage.trim() || "Shipment created.",
      },
    ]);

    if (eventErr) {
      // shipment exists, event failed — still continue but show info
      console.warn("Event insert error:", eventErr);
    }

    // 3) Email notification (Edge Function) — do NOT block success on this
    try {
      await supabase.functions.invoke("shipment-notify", {
        body: {
          to: ce,
          clientName: cn,
          trackingNumber,
          publicLink,
          origin: o,
          destination: d,
          status,
        },
      });
    } catch (err) {
      console.warn("Email notify failed:", err);
    }

    setBusy(false);

    // go to detail page
    nav(`${ADMIN_PATH}/app/shipments/${shipment.id}`);
  }

  return (
    <>
      <Helmet>
        <title>Create Shipment | Admin</title>
      </Helmet>

      <div className="adminPage">
        <div className="adminTop">
          <div>
            <h1 className="adminTitle">Create shipment</h1>
            <p className="adminSub">One clean form. Tracking number is auto-generated.</p>
          </div>
        </div>

        <form className="adminCard adminFormOneCol" onSubmit={onSubmit}>
          {/* Tracking */}
          <div className="field">
            <label>Tracking number</label>
            <div className="row">
              <input className="input" value={trackingNumber} readOnly />
              <button type="button" className="btn btn-ghost" onClick={regen}>
                Regenerate
              </button>
              <button type="button" className="btn btn-ghost" onClick={copyLink}>
                <FiCopy /> Copy link
              </button>
            </div>
            <p className="hint">{publicLink}</p>
          </div>

          {/* Client */}
          <div className="field">
            <label>Client name</label>
            <input className="input" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="e.g. Seraphiel Ray" />
          </div>

          <div className="field">
            <label>Client email</label>
            <input className="input" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} placeholder="e.g. seraphielray@gmail.com" />
          </div>

          <div className="field">
            <label>Client phone (optional)</label>
            <input className="input" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} placeholder="e.g. +237..." />
          </div>

          {/* Route */}
          <div className="field">
            <label>Origin</label>
            <input className="input" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="e.g. Douala, Cameroon" />
          </div>

          <div className="field">
            <label>Destination</label>
            <input className="input" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g. Lagos, Nigeria" />
          </div>

          {/* Shipment info */}
          <div className="field">
            <label>Status</label>
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Cargo type</label>
            <input className="input" value={cargoType} onChange={(e) => setCargoType(e.target.value)} placeholder="e.g. Electronics, Documents, General cargo" />
          </div>

          <div className="field">
            <label>ETA (optional)</label>
            <input className="input" type="datetime-local" value={eta} onChange={(e) => setEta(e.target.value)} />
          </div>

          <div className="field">
            <label>Notes (optional)</label>
            <textarea className="input" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Any notes the admin wants to keep..." />
          </div>

          {/* First event */}
          <div className="divider" />

          <div className="field">
            <label>First timeline event time</label>
            <input className="input" type="datetime-local" value={eventTime} onChange={(e) => setEventTime(e.target.value)} />
          </div>

          <div className="field">
            <label>First event location (optional)</label>
            <input className="input" value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} placeholder="Default will use origin" />
          </div>

          <div className="field">
            <label>First event message</label>
            <input className="input" value={eventMessage} onChange={(e) => setEventMessage(e.target.value)} placeholder="e.g. Shipment created." />
          </div>

          {/* Actions */}
          <div className="row actions">
            <button className="btn btn-primary" type="submit" disabled={busy}>
              <FiSave /> {busy ? "Creating..." : "Create shipment"}
            </button>

            <button
              className="btn btn-ghost"
              type="button"
              disabled={busy}
              onClick={async () => {
                // quick mail test: just trigger email template (optional)
                try {
                  setMsg("");
                  await supabase.functions.invoke("shipment-notify", {
                    body: { to: clientEmail.trim(), clientName: clientName.trim(), trackingNumber, publicLink, origin: origin.trim(), destination: destination.trim(), status },
                  });
                  setMsg("Email triggered (if configured).");
                } catch {
                  setMsg("Email failed (check function).");
                }
              }}
            >
              <FiMail /> Send test email
            </button>
          </div>

          {msg ? <p className="adminMsg">{msg}</p> : null}
        </form>
      </div>
    </>
  );
}
