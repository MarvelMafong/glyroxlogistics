import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient.js";
import { sendEmail } from "../../lib/email.js";

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function set(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setMsg("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErr("Please fill name, email, and message.");
      return;
    }

    setBusy(true);

    // 1) Save to DB
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    const { error: dbErr } = await supabase.from("contact_messages").insert(payload);

    if (dbErr) {
      setBusy(false);
      setErr(dbErr.message);
      return;
    }

    // 2) Send emails (admin + sender)
    try {
      await sendEmail("contact", payload);
      setMsg("Message sent successfully.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (e2) {
      setMsg("Saved, but email failed. Check Edge Function logs.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Helmet><title>Contact | Glyrox</title></Helmet>

      <main className="section">
        <div className="container">
          <div className="card" style={{ padding: 18, maxWidth: 720, margin: "0 auto" }}>
            <h1 style={{ margin: 0 }}>Contact</h1>
            <p className="small-muted" style={{ marginTop: 6 }}>
              Send a message to Glyrox support.
            </p>

            <form onSubmit={submit} style={{ display: "grid", gap: 12, marginTop: 14 }}>
              <div className="adminField">
                <label>Your name</label>
                <input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Your email</label>
                <input className="input" value={form.email} onChange={(e) => set("email", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Subject (optional)</label>
                <input className="input" value={form.subject} onChange={(e) => set("subject", e.target.value)} />
              </div>

              <div className="adminField">
                <label>Message</label>
                <textarea className="input" rows={5} value={form.message} onChange={(e) => set("message", e.target.value)} />
              </div>

              {err ? <div style={{ color: "crimson" }}>{err}</div> : null}
              {msg ? <div style={{ color: "#0a7" }}>{msg}</div> : null}

              <button className="btn btn-primary" disabled={busy} type="submit">
                {busy ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
