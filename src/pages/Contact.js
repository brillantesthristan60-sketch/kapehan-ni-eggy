import React, { useState } from "react";

function Contact() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback("📬 Thank you for reaching out! We’ll get back to you soon.");
  };

  return (
    <section className="contact container mt-4">
      <h2 className="text-center mb-4">Contact Us</h2>
      <p className="text-center text-muted mb-5">
        Have questions or feedback? We'd love to hear from you.
      </p>

      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" className="form-control" placeholder="Maria Santos" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" placeholder="example@gmail.com" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            className="form-control"
            rows="4"
            placeholder="Write your message here..."
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-dark w-100">Send Message</button>
      </form>

      {feedback && <p className="text-success text-center mt-4 fw-bold">{feedback}</p>}

      <div className="contact-info text-center mt-5">
        <h5>📍 Visit Us</h5>
        <p>123 Coffee Street, Cabuyao, Laguna</p>
        <h5>📞 Call</h5>
        <p>+63 912 345 6789</p>
        <h5>🕒 Hours</h5>
        <p>Mon–Sun: 7:00 AM – 10:00 PM</p>
      </div>
    </section>
  );
}

export default Contact;
