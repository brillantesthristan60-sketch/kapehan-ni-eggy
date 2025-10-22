import React, { useState } from "react";

function Reservation() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("✅ Reservation confirmed! We look forward to seeing you.");
  };

  return (
    <section className="reservation container mt-4">
      <h2 className="text-center mb-4">Table Reservation</h2>
      <p className="text-center text-muted mb-5">
        Reserve your spot and enjoy a relaxing cup of coffee at Kapehan ni Eggy.
      </p>

      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-control" placeholder="Juan Dela Cruz" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Contact Number</label>
          <input type="tel" className="form-control" placeholder="09XX-XXX-XXXX" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Date</label>
          <input type="date" className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Time</label>
          <input type="time" className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Number of Guests</label>
          <input type="number" className="form-control" min="1" defaultValue="2" required />
        </div>
        <button type="submit" className="btn btn-dark w-100">Confirm Reservation</button>
      </form>

      {message && <p className="text-success text-center mt-4 fw-bold">{message}</p>}
    </section>
  );
}

export default Reservation;
