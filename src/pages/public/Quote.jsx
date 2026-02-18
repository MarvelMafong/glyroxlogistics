import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient.js";

export default function Quote() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    service: "Road freight",
    origin: "",
    destination: "",
    cargo_type: "",
    weight_kg: "",
    note: "",
  });

  function set(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setMsg("");

    if (!form.full_name.trim() || !form.email.trim() || !form.origin.trim() || !form.destination.trim()) {
      setErr("Name, email, origin and destination are required.");
      return;
    }

    setBusy(true);

    const payload = {
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      service: (form.service || "").trim(),
      origin: form.origin.trim(),
      destination: form.destination.trim(),
      cargo_type: form.cargo_type.trim(),
      weight_kg: form.weight_kg ? Number(form.weight_kg) : null,
      note: form.note.trim(),
    };

    // 1) Save to DB
    const { error: dbErr } = await supabase.from("quote_requests").insert(payload);

    if (dbErr) {
      setBusy(false);
      setErr(dbErr.message);
      return;
    }

    // 2) Email admin + user (Edge Function: resend-email)
    // IMPORTANT: Your function is /resend-email, not /send-email
    const { data, error: fnErr } = await supabase.functions.invoke("resend-email", {
      body: { type: "quote", payload },
    });

    setBusy(false);

    if (fnErr) {
      // Don’t break the UX: it saved already
      setMsg("Saved, but email failed. Check Edge Function logs.");
      return;
    }

    // Sometimes the function returns { error: ... } without throwing
    if (data?.error) {
      setMsg("Saved, but email failed. Check Edge Function logs.");
      return;
    }

    setMsg("Quote request sent successfully.");
    setForm({
      full_name: "",
      email: "",
      phone: "",
      service: "Road freight",
      origin: "",
      destination: "",
      cargo_type: "",
      weight_kg: "",
      note: "",
    });
  }

  return (
    <>
      <Helmet>
        <title>Request a quote | Glyrox</title>
      </Helmet>

      <main className="section">
        <div className="container">
          <div className="card" style={{ padding: 16 }}>
            <h1 style={{ margin: 0 }}>Request a quote</h1>
            <p className="small-muted" style={{ marginTop: 6 }}>
              Fill the form and we’ll respond via email.
            </p>
          </div>

          <div className="card" style={{ padding: 16, marginTop: 12 }}>
            <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
              <div className="adminField">
                <label>Full name</label>
                <input className="input" value={form.full_name} onChange={(e) => set("full_name", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Email</label>
                <input className="input" value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Phone</label>
                <input className="input" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Service</label>
                <select className="input" value={form.service} onChange={(e) => set("service", e.target.value)}>
                  <option>Road freight</option>
                  <option>Air freight</option>
                  <option>Sea freight</option>
                  <option>Customs</option>
                  <option>Warehousing</option>
                </select>
              </div>

              <div className="adminField">
                <label>Origin</label>
                <input className="input" value={form.origin} onChange={(e) => set("origin", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Destination</label>
                <input className="input" value={form.destination} onChange={(e) => set("destination", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Cargo type</label>
                <input className="input" value={form.cargo_type} onChange={(e) => set("cargo_type", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Weight (kg)</label>
                <input className="input" value={form.weight_kg} onChange={(e) => set("weight_kg", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Note</label>
                <textarea className="input" rows={5} value={form.note} onChange={(e) => set("note", e.target.value)} />
              </div>

              {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
              {msg ? <div style={{ color: "#0a7" }}>{msg}</div> : null}

              <button className="btn btn-primary" disabled={busy} type="submit">
                {busy ? "Sending…" : "Request quote"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
