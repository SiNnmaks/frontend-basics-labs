import React, { useState } from "react";

const portfolioItems = [
  {
    id: 1,
    title: "Modern Essentials Apparel",
    category: "POPULAR",
    size: "tall-left",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    title: "Minimalist Smart Watch",
    category: "LATEST",
    size: "wide-top-right",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    title: "Editorial Magazine Layout",
    category: "FOLLOWING",
    size: "small-mid-1",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    title: "Savory Brand Packaging",
    category: "POPULAR",
    size: "small-mid-2",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    title: "Geometric Still Life",
    category: "UPCOMING",
    size: "bottom-left",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    title: "Creative Markers Illustration",
    category: "LATEST",
    size: "tall-bottom-right",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&q=80",
  },
];

const tabs = ["ALL", "POPULAR", "LATEST", "FOLLOWING", "UPCOMING"];

function Portfolio() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredItems =
    activeTab === "ALL"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeTab);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-tag">
          <span>OUR PORTFOLIO</span>
          <i className="tag-line"></i>
        </div>
        <h2 className="section-title">
          Check Our Recent <br /> Client Work
        </h2>

        <div className="portfolio-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className={`portfolio-grid ${activeTab !== "ALL" ? "filtered-grid" : ""}`}>
          {filteredItems.map((item) => (
            <div className={`portfolio-card ${item.size}`} key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="portfolio-overlay">
                <h4>{item.title}</h4>
                <span>{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;