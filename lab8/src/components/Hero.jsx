import React from "react";

const stats = [
  { value: "15k+", label: "Happy Customer" },
  { value: "12k+", label: "Ticket Solved" },
  { value: "9/10", label: "Average Rating" },
];

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-blob-bg">
        <img
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80"
          alt="Jo Breed Creative Director"
          className="hero-person-img"
        />
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-greeting">HEY THERE !</p>
          <h1 className="hero-title">I AM JO BREED</h1>
          <p className="hero-subtitle">CREATIVE ART DIRECTOR & DESIGNER</p>

          <div className="social-icons">
            <a href="#twitter" aria-label="Twitter">𝕏</a>
            <a href="#skype" aria-label="Skype">S</a>
            <a href="#instagram" aria-label="Instagram">◎</a>
            <a href="#dribbble" aria-label="Dribbble">🏀</a>
            <a href="#vimeo" aria-label="Vimeo">V</a>
          </div>

          <a href="#portfolio" className="btn-gradient">
            SEE MY WORK
          </a>

          <div className="stats-row">
            {stats.map((item, index) => (
              <div className="stat-card" key={index}>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;