import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.message) {
      setStatus("❌ Please fill all fields");
      return false;
    }

    if (!form.email.includes("@")) {
      setStatus("❌ Invalid email format");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setStatus("");

    try {
      await new Promise((res) => setTimeout(res, 1500));

      setStatus("✅ Message sent successfully! We will contact you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("❌ Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.title}>Contact Us</h2>

      {/* OFFICE CARD */}
      <div style={styles.card}>
        <h3>🌍 Explore Nepal Tourism Office</h3>
        <p>📍 Thamel, Kathmandu, Nepal</p>
        <p>📞 +977-9800000000</p>
        <p>📧 explore@nepaltravel.com</p>

        <a
          href="https://wa.me/9779800000000"
          target="_blank"
          rel="noreferrer"
          style={styles.whatsapp}
        >
          💬 Chat on WhatsApp
        </a>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />

        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          style={styles.textarea}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {status && (
          <p
            style={{
              marginTop: "10px",
              textAlign: "center",
              color: status.includes("❌") ? "red" : "green",
              fontWeight: "bold",
            }}
          >
            {status}
          </p>
        )}
      </form>

      {/* MAP */}
      <div style={styles.mapCard}>
        <h3>📍 Janakpur Location</h3>

        <iframe
          title="Janakpur Map"
          src="https://www.google.com/maps?q=26.735573,85.926463&z=15&output=embed"
          width="100%"
          height="260"
          style={styles.map}
          loading="lazy"
        ></iframe>
      </div>

      {/* EMERGENCY */}
      <div style={styles.emergency}>
        <h3>🚨 Emergency Contacts</h3>
        <p>🚓 Tourist Police: 1144</p>
        <p>🚑 Ambulance: 102</p>
        <p>🔥 Fire Service: 101</p>
      </div>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/9779800000000"
        target="_blank"
        rel="noreferrer"
        style={styles.floatingBtn}
      >
        💬
      </a>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px 20px",
    background: "#f8fafc",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  card: {
    maxWidth: "500px",
    margin: "0 auto 30px",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  whatsapp: {
    display: "inline-block",
    marginTop: "10px",
    padding: "10px 15px",
    background: "green",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
  },
  form: {
    maxWidth: "500px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#0f172a",
    color: "white",
    cursor: "pointer",
  },
  mapCard: {
    maxWidth: "700px",
    margin: "40px auto",
    textAlign: "center",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
  },
  map: {
    border: 0,
    borderRadius: "10px",
  },
  emergency: {
    textAlign: "center",
    marginTop: "40px",
  },
  floatingBtn: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "green",
    color: "white",
    padding: "15px",
    borderRadius: "50%",
    fontSize: "20px",
    textDecoration: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  },
};

export default Contact;