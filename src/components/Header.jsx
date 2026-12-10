import { useState } from "react";
import { BUSINESS } from "../data";
import Logo from "./Logo";

const LINKS = [
  ["#home", "Home"],
  ["#fleet", "Fleet"],
  ["#services", "Services"],
  ["#book", "Book"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-left">
        <a href="#home" onClick={closeMenu}>
          <Logo size="sm" />
        </a>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="header-right">
        <a
          href={`tel:${BUSINESS.displayPhone.replace(/\s/g, "")}`}
          className="hotline"
        >
          <span className="hotline-dot" />
          <span className="hotline-label">Hotline</span>
          <span className="hotline-number">
            {BUSINESS.displayPhone}
          </span>
        </a>

        <button
          className={`menu-btn ${menuOpen ? "active" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <button
          className="nav-backdrop"
          aria-label="Close navigation"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}