import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const BRAND = "Glace";
const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/cart", label: "Shop" },
  { to: "/about", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo">{BRAND}</Link>
      <button className="toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        ☰
      </button>
      <nav className={open ? "links open" : "links"}>
        {links.map(({ to, label }) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}