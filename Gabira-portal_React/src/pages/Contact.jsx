import { useState } from "react";
import { submitContactMessage } from "../services/dataService";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ text: "", type: "" });

    try {
      await submitContactMessage(formData);
      setMsg({
        text: "Thanks! Your message has been sent — we'll be in touch soon.",
        type: "success"
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setMsg({ text: err.message || "Failed to send message.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="contact-wrap">
        <address>
          <h2>Get in Touch</h2>
          <p>
            <strong>Address:</strong><br />
            Gabira Giving Portal<br />
            KG 15 Ave, Kacyiru<br />
            Kigali, Rwanda
          </p>
          <p>
            <strong>Telephone:</strong><br />
            +250 788 123 456
          </p>
          <p>
            <strong>Email:</strong><br />
            hello@gabiragiving.rw
          </p>
        </address>

        <form className="app-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          <p className="form-sub">We usually reply within one business day.</p>

          <div className="form-row">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              required
              minLength={2}
              maxLength={60}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-row">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-row">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              required
              minLength={3}
              maxLength={80}
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={5}
              required
              minLength={10}
              maxLength={800}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            <span className="hint">{formData.message.length} / 800 characters</span>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
          {msg.text && <div className={`form-msg show ${msg.type}`}>{msg.text}</div>}
        </form>
      </div>
    </main>
  );
}
