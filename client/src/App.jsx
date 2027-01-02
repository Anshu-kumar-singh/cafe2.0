import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import MenuSection from "./components/MenuSection/MenuSection";
import BookSeat from "./components/BookSeat/BookSeat";
import InfoSection from "./components/InfoSection/InfoSection";
import Login from "./components/Login/Login";
import "./theme.css";

const Home = () => (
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}