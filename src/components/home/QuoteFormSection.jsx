import "./QuoteFormSection.css";
import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function QuoteFormSection() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  async function onSubmit(e) {
    e.preventDefault();
    if (busy) return;

    setBusy(true);
    setStatus({ type: "", msg: "" });

    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mykdpygd", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });

      if (res.ok) {
        form.reset();
        setStatus({ type: "ok", msg: "Your message has been received. We’ll respond shortly." });
        setOpen(false);
      } else {
        setStatus({ type: "err", msg: "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ type: "err", msg: "Network error. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="quoteSection" id="quote">
      <div className="container">
        <p className="quoteKicker">Request a Quote</p>

        {/* FULL-WIDTH GREEN STRIP (always) */}
        <button
          type="button"
          className={"quoteStrip" + (open ? " open" : "")}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="quotePanel"
        >
          <div className="quoteStripLeft">
            <h2 className="quoteStripTitle">Request a freight quote</h2>
            <p className="quoteStripSub">
              Share destination, cargo details, and your ready date. We will reply with clear next steps.
            </p>
          </div>

          <div className="quoteStripRight">
            <span className="quoteStripBtn">
              {open ? "Close" : "Open form"} {open ? <FiChevronUp /> : <FiChevronDown />}
            </span>
          </div>
        </button>

        {/* DROP-DOWN WHITE FORM (only when open) */}
        {open ? (
          <div className="quotePanel card" id="quotePanel">
            <form className="quoteForm" onSubmit={onSubmit}>
              <div className="quoteGrid">
                <div className="field">
                  <label className="label" htmlFor="q_name">Full name</label>
                  <input className="input" id="q_name" name="name" placeholder="John Doe" required />
                </div>

                <div className="field">
                  <label className="label" htmlFor="q_email">Email</label>
                  <input className="input" id="q_email" name="email" placeholder="john@email.com" required />
                </div>

                <div className="field">
                  <label className="label" htmlFor="q_phone">Phone (optional)</label>
                  <input className="input" id="q_phone" name="phone" placeholder="+1 000 000 0000" />
                </div>

                <div className="field">
                  <label className="label" htmlFor="q_destination">Delivery location</label>
                  <input className="input" id="q_destination" name="destination" placeholder="Los Angeles, CA" required />
                </div>

                <div className="field">
                  <label className="label" htmlFor="q_ready">Ready date</label>
                  <input className="input" id="q_ready" name="ready_date" type="date" required />
                </div>

                <div className="field">
                  <label className="label" htmlFor="q_mode">Shipping mode</label>
                  <select className="input" id="q_mode" name="mode" required>
                    <option value="">Select</option>
                    <option value="Air">Air</option>
                    <option value="Ocean">Ocean</option>
                    <option value="Ground">Ground</option>
                    <option value="Express">Express</option>
                  </select>
                </div>

                <div className="field fieldFull">
                  <label className="label" htmlFor="q_details">Cargo details</label>
                  <textarea
                    className="input textarea"
                    id="q_details"
                    name="details"
                    placeholder="What are you shipping? Quantity, weight, dimensions, special handling, etc."
                    rows={5}
                    required
                  />
                </div>

                {/* helpful meta */}
                <input type="hidden" name="source" value="Glyrox Website - Quote Request" />
              </div>

              <div className="quoteActions">
                <button className="btn btn-primary" type="submit" disabled={busy}>
                  {busy ? "Sending..." : "Send request"}
                </button>

                {status.msg ? (
                  <p className={"quoteStatus " + (status.type === "ok" ? "ok" : "err")}>
                    {status.msg}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        ) : null}
      </div>
    </section>
  );
}
