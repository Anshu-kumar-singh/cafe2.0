import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const Page = ({ name }) => <h1 style={{ padding: "140px 6%" }}>{name}</h1>;

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/menu" element={<Page name="Menu" />} />
        <Route path="/cart" element={<Page name="Shop" />} />
        <Route path="/about" element={<Page name="Contact" />} />
      </Routes>
    </BrowserRouter>
  );
}