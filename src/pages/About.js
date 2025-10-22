import React from "react";

function About() {
  return (
    <section className="about container mt-4">
      <h2 className="text-center mb-4">About Us</h2>

      <div className="row align-items-center">
        <div className="col-md-6 mb-4">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
            alt="Cafe interior"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <h4>Our Story</h4>
          <p>
            Kapehan ni Eggy started as a humble dream — to bring people together
            over the rich aroma and taste of quality coffee. Founded in 2024 in
            the heart of Cabuyao, we believe that every cup tells a story.
          </p>
          <h4>Our Passion</h4>
          <p>
            From carefully sourced beans to expertly crafted brews, our team is
            dedicated to serving happiness one sip at a time. Whether you’re
            catching up with friends, studying, or working, we’ve got the
            perfect coffee to match your vibe.
          </p>
          <h4>Visit Us</h4>
          <p>
            Drop by and experience the warmth of Kapehan ni Eggy — where coffee,
            comfort, and community meet.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
