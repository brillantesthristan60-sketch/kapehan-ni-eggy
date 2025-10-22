import React, { useState } from "react";

function Order() {
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmation("✅ Thank you! Your order has been placed.");
  };

  return (
    <section>
      <h2>Order & Payment</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Select Drink</label>
          <select className="form-control" required>
            <option>Espresso - ₱60</option>
            <option>Latte - ₱75</option>
            <option>Cappuccino - ₱70</option>
            <option>Mocha - ₱70</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Quantity</label>
          <input type="number" className="form-control" min="1" defaultValue="1" required />
        </div>
        <div className="mb-3">
          <label>Full Name</label>
          <input type="text" className="form-control" placeholder="Juan Dela Cruz" required />
        </div>
        <button className="btn btn-dark">Place Order</button>
      </form>
      <p className="mt-3 text-success">{confirmation}</p>
    </section>
  );
}
export default Order;
