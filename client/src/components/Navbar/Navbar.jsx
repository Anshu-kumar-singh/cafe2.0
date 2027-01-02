import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const BRAND = "Glace";

const links = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#book", label: "Book Your Seat" },
  { href: "#info", label: "Info" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        {BRAND}
      </a>

      <button
        className="toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        ☰
      </button>

      <nav className={open ? "links open" : "links"}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={(e) => smoothScroll(e, href)}>
            {label}
          </a>
        ))}
        {user ? (
          <button className="logout" onClick={logout}>
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
}
