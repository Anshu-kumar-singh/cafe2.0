import { useEffect, useState } from "react";
import latte from "../../assets/latte.png";
import mocha from "../../assets/mocha.png";
import matcha from "../../assets/matcha.png";
import tea from "../../assets/tea.png";
import bean from "../../assets/bean.png";
import choco from "../../assets/choco.png";
import leaf from "../../assets/leaf.png";
import leamon from "../../assets/leamon.png";
import "./HeroSection.css";

const drinks = [
  {
    name: "Latte",
    img: latte,
    bg: bean,
    bgText: "Iced Latte Espresso",
    glow: "#4a3426",
    base: "#140d09",
    title: ["Iced Latte", "& Double Espresso"],
    desc: "Two shots of espresso over cold milk and ice. Smooth and lightly sweet.",
  },
  {
    name: "Mocha",
    img: mocha,
    bg: choco,
    bgText: "Dark Choco Mocha",
    glow: "#4a2418",
    base: "#120806",
    title: ["Iced Mocha", "& Dark Chocolate"],
    desc: "Rich chocolate and espresso with cold milk, topped with cream.",
  },
  {
    name: "Matcha",
    img: matcha,
    bg: leaf,
    bgText: "Ceremonial Matcha",
    glow: "#2f4a24",
    base: "#0a1408",
    title: ["Iced Matcha", "& Ceremonial Green"],
    desc: "Creamy whisked matcha layered over milk and ice.",
  },
  {
    name: "Lemon Tea",
    img: tea,
    bg: leamon,
    bgText: "Black Tea Lemon",
    glow: "#7a4210",
    base: "#1a0d03",
    title: ["Iced Tea", "& Fresh Lemon"],
    desc: "Cold black tea with lemon and mint. Crisp and refreshing.",
  },
];

export default function HeroSection() {
  const [selected, setSelected] = useState(drinks[0]);
  const [previous, setPrevious] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--glow", selected.glow);
    root.style.setProperty("--base", selected.base);
  }, [selected]);

  const choose = (drink) => {
    if (drink.name === selected.name) return;
    setPrevious(selected);
    setSelected(drink);
  };

  return (
    <section id="home" className="hero">
      {previous && (
        <span
          key={`out-${previous.name}`}
          className="watermark out"
          aria-hidden="true"
        >
          {previous.bgText}
        </span>
      )}
      <span
        key={`in-${selected.name}`}
        className="watermark in"
        aria-hidden="true"
      >
        {selected.bgText}
      </span>

      {drinks.map((d) => (
        <img
          key={d.name}
          className={
            d.name === selected.name ? "particles active" : "particles"
          }
          src={d.bg}
          alt=""
        />
      ))}

      <div className="hero-left">
        <div key={selected.name} className="hero-text">
          <h1>
            {selected.title[0]}
            <br />
            {selected.title[1]}
          </h1>
          <p>{selected.desc}</p>
        </div>
        <a href="#menu" className="order-btn">
          Order Now
        </a>
      </div>

      {drinks.map((d) => (
        <img
          key={d.name}
          className={d.name === selected.name ? "hero-cup active" : "hero-cup"}
          src={d.img}
          alt={d.name}
          aria-hidden={d.name !== selected.name}
        />
      ))}

      <div className="hero-right">
        <h2>Slow Brewed, Served Cold</h2>
        <p>Small batches, clear ice, made to order.</p>
        <div className="thumbs">
          {drinks.map((d) => (
            <button
              key={d.name}
              className={d.name === selected.name ? "thumb active" : "thumb"}
              onClick={() => choose(d)}
            >
              <img src={d.img} alt={d.name} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
