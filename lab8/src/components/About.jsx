import React from "react";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-blob-shadow"></div>
          <div className="about-blob">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=650&q=80"
              alt="About Jo Breed"
            />
          </div>
        </div>

        <div className="about-info">
          <div className="section-tag">
            <span>ABOUT ME</span>
            <i className="tag-line"></i>
          </div>
          <h2 className="section-title">
            Creative Art Director <br /> And Designer
          </h2>
          <p className="section-desc">
            Also signs his face were signs fish don't first isn't over evening hath
            divided days light darkness gathering moved dry all darkness then fourth
            can't create d forth Also signs Also signs his face were moltenus Also
            signs his face
          </p>
          <a href="#contact" className="btn-gradient">
            DOWNLOAD CV
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;