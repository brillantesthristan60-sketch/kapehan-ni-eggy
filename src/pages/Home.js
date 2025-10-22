import React from "react";

function Home() {
  return (
    <>
      <div className="special-offer text-center p-3 bg-warning fw-bold">
        Today Only: Buy 1 Latte, Get 1 Free!
      </div>

      <section className="hero text-center p-5 bg-light rounded">
        <h1>Kapehan ni Eggy</h1>
        <p>Serving the best coffee in town — one cup at a time.</p>
        <a href="/menu" className="btn pastel-brown-btn">View Menu</a>
      </section>
    </>
  );
}

export default Home;
