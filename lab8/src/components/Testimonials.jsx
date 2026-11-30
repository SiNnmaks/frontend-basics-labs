import React, { useState } from "react";

const testimonialsData = [
  {
    id: 0,
    name: "Roser Henrique",
    role: "Project Manager, Apple",
    text: "Waters can not replenish hath fly and be to brought isn't very days behold without land every above lights us fruitful wherein divide it him fowl moving may beginning subdue fly waters can't replenish hath fly and be to brought isn't very days behold",
    rating: 4,
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 1,
    name: "Elena Rostova",
    role: "Product Lead, Figma",
    text: "Working with Jo Breed transformed our visual identity completely. Every screen was delivered ahead of schedule with extraordinary attention to typography, spacing, and user flow across mobile and desktop.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Marcus Vance",
    role: "Founder, Studio Nord",
    text: "Clean architecture, bold gradients, and seamless responsive behavior on every viewport. Our conversion rate grew significantly right after launching the redesigned portfolio experience.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonialsData[activeIndex];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-tag">
          <span>OUR TESTIMONIAL</span>
          <i className="tag-line"></i>
        </div>
        <h2 className="section-title">
          Honourable Client Says <br /> About Me
        </h2>

        <div className="testimonial-layout">
          <div className="testimonial-visual">
            <div className="testimonial-blob-shadow"></div>
            <div className="testimonial-blob"></div>
            <div className="testimonial-photo-box">
              <img src={current.photo} alt={current.name} />
            </div>
          </div>

          <div className="testimonial-content">
            <h3>{current.name}</h3>
            <p className="client-role">{current.role}</p>
            <p className="client-quote">{current.text}</p>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={star <= current.rating ? "star active" : "star"}>
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="slider-dots">
          {testimonialsData.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              className={`dot ${activeIndex === idx ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;