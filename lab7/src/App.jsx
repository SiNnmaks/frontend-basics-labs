import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";
import "./App.css";

const goodsData = [
  {
    id: 1,
    title: "Акустична гітара Yamaha F310",
    price: 7490,
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&q=80",
  },
  {
    id: 2,
    title: "Настільна гра D&D Starter Set",
    price: 1350,
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400&q=80",
  },
  {
    id: 3,
    title: "Набір скетч-маркерів Touch 48 pcs",
    price: 690,
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80",
  },
  {
    id: 4,
    title: "Бездротова миша Logitech G Pro",
    price: 3890,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80",
  },
  {
    id: 5,
    title: "Скетчбук для малювання A4",
    price: 380,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80",
  },
  {
    id: 6,
    title: "Бездротові навушники JBL Tune 720BT",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  },
];

function App() {
  return (
    <div className="app-container">
      <section className="task-block">
        <Header />
        <Content />
        <Image />
      </section>

      <hr className="divider" />

      <section className="task-block">
        <h2>Мої рекомендації та товари</h2>
        <div className="goods-grid">
          {goodsData.map((item) => (
            <GoodsCard
              key={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;