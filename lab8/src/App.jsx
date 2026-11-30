import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Portfolio from "./components/Portfolio";
import "./App.css";

function App() {
  return (
    <div className="breed-site">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Portfolio />
      </main>
      <footer id="contact" className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} BREED Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;