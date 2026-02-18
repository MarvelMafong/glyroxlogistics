import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";
import LocationSearchInput from "../../components/map/LocationSearchInput.jsx";

const ADMIN_BASE = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

function genTracking() {
  const n = Math.floor(10000 + Math.random() * 90000);
  return `GLX-${n}`;
}

export default function AdminCreateShipment() {
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const [tracking] = useState(() => genTracking());

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [goodsType, setGoodsType] = useState("");
  const [status, setStatus] = useState("In transit");

  // ✅ picked objects from autocomplete
  const [originPick, setOriginPick] = useState(null); // {label, lat, lng}
  const [destPick, setDestPick] = useState(null);

  // optional note
  const [note, setNote] = useState("");

  const cargoSuggestions = useMemo(
    () => [
      "Documents",
      "Electronics",
      "Clothing",
      "Food",
      "Medical supplies",
      "Machinery",
      "Animals",
      "Furniture",
      "Cosmetics",
      "Fragile goods",
      "Other",
    ],
    []
  );

  async function submit(e) {
    e.preventDefault();
    setErr("");

    if (!clientName.trim() || !clientEmail.trim()) {
      setErr("Client name and email are required.");
      return;
    }
    if (!originPick?.label || !destPick?.label) {
      setErr("Pick origin and destination from suggestions.");
      return;
    }

    setBusy(true);

    const payload = {
      tracking_number: tracking,

      client_name: clientName.trim(),
      client_email: clientEmail.trim(),
      phone: phone.trim(),

      goods_type: goodsType.trim(),
      status,

      // ✅ store text + coords
      origin_city: originPick.label,
      origin_state: "",
      destination_city: destPick.label,
      destination_state: "",

      origin_lat: originPick.lat,
      origin_lng: originPick.lng,
      destination_lat: destPick.lat,
      destination_lng: destPick.lng,

      note: note.trim(),
    };

    const { data, error } = await supabase.from("shipments").insert(payload).select("id").single();

    setBusy(false);

    if (error) {
      setErr(error.message);
      return;
    }

    nav(`${ADMIN_BASE}/app/shipments/${data.id}`);
  }

  return (
    <>
      <Helmet>
        <title>Create shipment | Glyrox Admin</title>
      </Helmet>

      <div className="adminPageHead">
        <div>
          <h1 className="adminTitle">Create shipment</h1>
          <p className="adminSub">Tracking number auto-generates. Pick origin/destination and create.</p>
        </div>
      </div>

      <div className="card adminCardPad">
        <form className="adminFormOneCol" onSubmit={submit}>
          <div className="adminField">
            <label>Tracking number</label>
            <input className="input" value={tracking} readOnly />
          </div>

          <div className="adminField">
            <label>Client name</label>
            <input className="input" value={clientName} onChange={(e) => setClientName(e.target.value)} />
          </div>

          <div className="adminField">
            <label>Client email</label>
            <input className="input" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} />
          </div>

          <div className="adminField">
            <label>Client phone</label>
            <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+237…" />
          </div>

          <div className="adminField">
            <label>Cargo type (type anything)</label>
            <input
              className="input"
              value={goodsType}
              onChange={(e) => setGoodsType(e.target.value)}
              list="cargo-types"
              placeholder="e.g. Electronics, Animal, Documents…"
            />
            <datalist id="cargo-types">
              {cargoSuggestions.map((x) => (
                <option key={x} value={x} />
              ))}
            </datalist>
          </div>

          <div className="adminField">
            <label>Status</label>
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>In transit</option>
              <option>Delivered</option>
              <option>Exception</option>
              <option>Pending</option>
            </select>
          </div>

          {/* ✅ TWO clean inputs instead of 4 */}
          <LocationSearchInput
            label="Origin (pick from suggestions)"
            placeholder="Type origin…"
            valueText={originPick?.label || ""}
            onPick={setOriginPick}
          />

          <LocationSearchInput
            label="Destination (pick from suggestions)"
            placeholder="Type destination…"
            valueText={destPick?.label || ""}
            onPick={setDestPick}
          />

          <div className="adminField">
            <label>Note (optional)</label>
            <textarea className="input" rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>

          {err ? <p style={{ color: "crimson", margin: 0 }}>{err}</p> : null}

          <button className="btn btn-primary" disabled={busy} type="submit">
            {busy ? "Creating…" : "Create shipment"}
          </button>
        </form>
      </div>
    </>
  );
}
