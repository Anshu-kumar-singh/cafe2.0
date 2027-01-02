import React, { useMemo, useState } from "react";
import "./MenuSection.css";

const menuItems = [
  {
    id: 1,
    name: "Classic Espresso",
    category: "Coffee",
    cuisine: "Italian",
    type: "Veg",
    price: 180,
    description: "Rich espresso with a deep aroma and smooth finish.",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&q=80",
    story:
      "A carefully extracted espresso made with freshly ground coffee beans.",
  },
  {
    id: 2,
    name: "Iced Caramel Latte",
    category: "Cold Drinks",
    cuisine: "American",
    type: "Veg",
    price: 290,
    description: "Cold milk, bold espresso and a touch of caramel.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
    story:
      "Our signature cold latte combines chilled milk with rich espresso and caramel.",
  },
  {
    id: 3,
    name: "Chocolate Croissant",
    category: "Desserts",
    cuisine: "French",
    type: "Veg",
    price: 240,
    description: "Flaky golden pastry filled with rich dark chocolate.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80",
    story:
      "Inspired by French patisserie, baked fresh for a delicate, buttery texture.",
  },
  {
    id: 4,
    name: "Matcha Iced Latte",
    category: "Cold Drinks",
    cuisine: "Japanese",
    type: "Veg",
    price: 320,
    description: "Premium matcha blended with creamy chilled milk.",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&q=80",
    story:
      "Made with finely ground Japanese green tea for a naturally earthy flavour.",
  },
  {
    id: 5,
    name: "Smoked Chicken Sandwich",
    category: "Food",
    cuisine: "American",
    type: "Non-Veg",
    price: 420,
    description: "Smoked chicken, fresh greens and toasted artisan bread.",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80",
    story:
      "A hearty sandwich made with smoked chicken and freshly prepared ingredients.",
  },
  {
    id: 6,
    name: "Chocolate Fudge Cake",
    category: "Desserts",
    cuisine: "British",
    type: "Veg",
    price: 350,
    description: "Layers of chocolate sponge and silky chocolate ganache.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    story:
      "A decadent chocolate dessert prepared for those who love rich flavours.",
  },
  {
    id: 7,
    name: "Cappuccino",
    category: "Coffee",
    cuisine: "Italian",
    type: "Veg",
    price: 220,
    description: "Fresh espresso topped with silky steamed milk foam.",
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?w=800&q=80",
    story:
      "A timeless coffee classic with balanced espresso and perfectly textured milk.",
  },
  {
    id: 8,
    name: "Citrus Cold Brew",
    category: "Cold Drinks",
    cuisine: "Indian",
    type: "Veg",
    price: 280,
    description: "Slow-brewed coffee with refreshing citrus notes.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80",
    story:
      "Cold-steeped coffee infused with refreshing citrus for a unique finish.",
  },
];

const categories = [
  "All Varieties",
  "Coffee",
  "Cold Drinks",
  "Desserts",
  "Food",
];

const cuisines = [
  "All Cuisines",
  "Italian",
  "Japanese",
  "French",
  "Indian",
  "American",
  "British",
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All Varieties");

  const [activeCuisine, setActiveCuisine] = useState("All Cuisines");

  const [activeType, setActiveType] = useState("All");

  const [selectedItem, setSelectedItem] = useState(null);

  const [cart, setCart] = useState([]);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const categoryMatch =
        activeCategory === "All Varieties" || item.category === activeCategory;

      const cuisineMatch =
        activeCuisine === "All Cuisines" || item.cuisine === activeCuisine;

      const typeMatch = activeType === "All" || item.type === activeType;

      return categoryMatch && cuisineMatch && typeMatch;
    });
  }, [activeCategory, activeCuisine, activeType]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  return (
    <section className="menu-section" id="menu">
      {/* Background decoration */}
      <div className="menu-glow menu-glow-one" />
      <div className="menu-glow menu-glow-two" />

      {/* Heading */}
      <div className="menu-heading">
        <span className="menu-eyebrow">DISCOVER • TASTE • EXPERIENCE</span>

        <h2>
          Our <span>Menu</span>
        </h2>

        <p>
          From handcrafted coffee to delightful desserts, explore flavours made
          to turn every moment into something special.
        </p>
      </div>

      {/* Category filters */}
      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Veg / Non Veg filters */}
      <div className="type-filters">
        {["All", "Veg", "Non-Veg"].map((type) => (
          <button
            key={type}
            className={activeType === type ? "active" : ""}
            onClick={() => setActiveType(type)}
          >
            {type === "All" ? "All Varieties" : type}
          </button>
        ))}
      </div>

      {/* Food Type filters */}
      <div className="cuisine-filters">
        {cuisines.map((cuisine) => (
          <button
            key={cuisine}
            className={activeCuisine === cuisine ? "active" : ""}
            onClick={() => setActiveCuisine(cuisine)}
          >
            {cuisine}
          </button>
        ))}
      </div>

      {/* Results information */}
      <div className="menu-results">
        <span>OUR COLLECTION</span>
        <span>{String(filteredItems.length).padStart(2, "0")} ITEMS</span>
      </div>

      {/* Product grid */}
      <div className="menu-grid">
        {filteredItems.map((item) => (
          <article className="menu-card" key={item.id}>
            <div className="menu-image">
              <img src={item.image} alt={item.name} />

              <span
                className={`food-badge ${
                  item.type === "Veg" ? "veg" : "non-veg"
                }`}
              >
                <i />
                {item.type}
              </span>

              <span className="country-badge">{item.cuisine}</span>

              <span className="image-number">
                #{String(item.id).padStart(2, "0")}
              </span>
            </div>

            <div className="menu-card-content">
              <div className="menu-card-top">
                <span className="menu-category">{item.category}</span>

                <span className="menu-price">₹{item.price}</span>
              </div>

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <div className="menu-card-actions">
                <button
                  className="story-button"
                  onClick={() => setSelectedItem(item)}
                >
                  STORY & PROCESS
                </button>

                <button className="add-button" onClick={() => addToCart(item)}>
                  + ADD
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="menu-empty">
          <h3>No items found</h3>
          <p>Try selecting another category or food type.</p>
          <button
            onClick={() => {
              setActiveCategory("All Varieties");
              setActiveCuisine("All Cuisines");
              setActiveType("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Cart indicator */}
      <div className="cart-indicator">
        <span>YOUR SELECTION</span>
        <strong>{cart.length}</strong>
      </div>

      {/* Story modal */}
      {selectedItem && (
        <div className="story-overlay" onClick={() => setSelectedItem(null)}>
          <div className="story-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedItem(null)}
            >
              ×
            </button>

            <img src={selectedItem.image} alt={selectedItem.name} />

            <div className="story-modal-content">
              <span>{selectedItem.category}</span>
              <h2>{selectedItem.name}</h2>
              <p>{selectedItem.story}</p>
              <strong>₹{selectedItem.price}</strong>

              <button
                onClick={() => {
                  addToCart(selectedItem);
                  setSelectedItem(null);
                }}
              >
                ADD TO SELECTION
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
