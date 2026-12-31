import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import MenuSection from "./components/MenuSection/MenuSection";
import "./theme.css";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />

        <MenuSection />

        {/* Shop Section */}
        <section id="shop" className="placeholder-section">
          <h1>Shop</h1>
        </section>

        {/* Contact Section */}
        <section id="contact" className="placeholder-section">
          <h1>Contact</h1>
        </section>
      </main>
    </>
  );
}
