import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import MenuSection from "./components/MenuSection/MenuSection";
import BookSeat from "./components/BookSeat/BookSeat";
import InfoSection from "./components/InfoSection/InfoSection";
import "./theme.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MenuSection />
        <BookSeat />
        <InfoSection />
      </main>
    </>
  );
}