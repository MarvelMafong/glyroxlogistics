// ContactSection.jsx
import "./ContactSection.css";
import { useState } from "react";

const CONTACT_ENDPOINT = "https://formspree.io/f/mqedlkzb";

export default function ContactSection() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const data = await res.json().catch(() => null);
      setStatus("error");
      setError(
        data?.errors?.[0]?.message || "Something went wrong. Please try again."
      );
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section className="contactSection" id="contact">
      {/* Kicker OUTSIDE container */}
      <div className="contactTop">
        <p className="contactKicker">Contact Us</p>
      </div>

      <div className="container">
        <div className="contactCard">
          {/* Left green column */}
          <div className="contactLeft">
            <h2 className="contactTitle">Contact Us</h2>
            <p className="contactSub">
              Have a tracking question, a shipment issue, or need help with delivery details.
              Send a message and we will respond with clear next steps.
            </p>

            <div className="contactInfo">
              <div className="contactInfoRow">
                <span className="contactInfoLabel">Email</span>
                <span className="contactInfoValue">support@glyrox.com</span>
              </div>

              <div className="contactInfoRow">
                <span className="contactInfoLabel">Phone</span>
                <span className="contactInfoValue">+1 (000) 000-0000</span>
              </div>

              <div className="contactInfoRow">
                <span className="contactInfoLabel">Location</span>
                <span className="contactInfoValue">United States</span>
              </div>
            </div>
          </div>

          {/* Right white column */}
          <div className="contactRight">
            {status === "success" ? (
              <div className="contactSuccess">
                <h3>Message sent</h3>
                <p>Your message has been received. We’ll respond shortly.</p>

                <button
                  className="btn btn-dark"
                  type="button"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contactForm" onSubmit={handleSubmit}>
                <div className="contactGrid">
                  <div className="field">
                    <label className="label" htmlFor="name">
                      Full name
                    </label>
                    <input
                      className="input"
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="email">
                      Email
                    </label>
                    <input
                      className="input"
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@email.com"
                      required
                    />
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="subject">
                      Subject
                    </label>
                    <input
                      className="input"
                      id="subject"
                      name="subject"
                      placeholder="Tracking help"
                      required
                    />
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="tracking">
                      Tracking number (optional)
                    </label>
                    <input
                      className="input"
                      id="tracking"
                      name="tracking"
                      placeholder="GLX-12345"
                    />
                  </div>

                  <div className="field fieldFull">
                    <label className="label" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      className="input textarea"
                      id="message"
                      name="message"
                      placeholder="Write your message here…"
                      rows={6}
                      required
                    />
                  </div>

                  {/* Helps you identify source in Formspree inbox */}
                  <input type="hidden" name="source" value="Glyrox Contact Form" />
                </div>

                {status === "error" ? (
                  <p className="contactError">{error}</p>
                ) : null}

                <div className="contactActions">
                  <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>

                  <p className="contactNote">We respond with clear next steps.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
