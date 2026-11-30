import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          <svg width="34" height="24" viewBox="0 0 38 26" fill="none">
            <path
              d="M4 22L12 4L16 14L22 4L26 16L31 8L34 22"
              stroke="url(#logoGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="38" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1b4fe4" />
                <stop offset="1" stopColor="#e228b5" />
              </linearGradient>
            </defs>
          </svg>
          <span>BREED</span>
        </a>

        <button
          type="button"
          className="burger-btn"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" className="active" onClick={() => setMenuOpen(false)}>HOME</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>PORTFOLIO</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>PAGES</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>BLOG</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;