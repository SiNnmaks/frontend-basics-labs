import React from "react";

const servicesData = [
  {
    id: 1,
    title: "Web Development",
    desc: "Fruit saw for brought fish forth had ave is man a that their Two he is dominion evening their Fruit saw for brought fish forth",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <rect x="14" y="14" width="32" height="32" stroke="#1b2a4e" strokeWidth="3" fill="#f39c12" />
        <line x1="14" y1="46" x2="46" y2="14" stroke="#1b2a4e" strokeWidth="3" />
        <path d="M10 14H50M14 10V50M14 46H54M46 14V54" stroke="#1b2a4e" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "UX/UI Design",
    desc: "Fruit saw for brought fish forth had ave is man a that their Two he is dominion evening their Fruit saw for brought fish forth",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="24" r="14" fill="#3498db" fillOpacity="0.85" />
        <circle cx="24" cy="38" r="14" fill="#e84393" fillOpacity="0.85" />
        <circle cx="40" cy="38" r="14" fill="#f1c40f" fillOpacity="0.85" />
        <circle cx="32" cy="34" r="7" fill="#2ecc71" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "WP Developing",
    desc: "Fruit saw for brought fish forth had ave is man a that their Two he is dominion evening their Fruit saw for brought fish forth",
    icon: (
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="26" fill="#00a8ff" />
        <rect x="18" y="21" width="28" height="18" rx="2" fill="#ffffff" />
        <rect x="21" y="24" width="22" height="12" fill="#1b2a4e" />
        <path d="M14 41H50L47 45H17L14 41Z" fill="#dcdde1" />
        <text x="24" y="33" fill="#ffffff" fontSize="9" fontWeight="bold">
          {"</>"}
        </text>
      </svg>
    ),
  },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-tag">
          <span>OUR SERVICE</span>
          <i className="tag-line"></i>
        </div>
        <h2 className="section-title">
          What Service We <br /> Offer For You
        </h2>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#contact" className="learn-more">
                LEARN MORE
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;