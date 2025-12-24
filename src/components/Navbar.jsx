import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`main-navigation ${scrolled ? "is-sticky" : ""}`}>
      {/* Top Branding Section */}
      <div className="branding-layer">
        <div className="container-wide">
          <div className="brand-flex">
            <div className="logos">
              <img src="/college-logo.png" alt="SNPSPM Logo" className="logo-img main" />
              <img src="/university-logo.png" alt="University Logo" className="logo-img uni d-hide-mobile" />
            </div>

            <div className="college-info">
              <h1 className="title-text">
                SANT NAMDEV <span className="gold-accent">PRASHASHKIYA SEVA</span>
                <small>PADVI MAHAVIDYALAYA, BASMATH</small>
              </h1>
            </div>

            <div className="location-badge">
              <span className="dist-pill">Dist. Hingoli</span>
            </div>

            <button 
              className={`nav-trigger ${open ? "active" : ""}`} 
              onClick={() => setOpen(!open)}
            >
              <div className="burger-icon">
                <span></span><span></span><span></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Menu Section */}
      <nav className={`nav-links-layer ${open ? "menu-open" : ""}`}>
        <div className="container-wide">
          <ul className="nav-list">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Administration", path: "/administration" },
              { name: "Academics", path: "/academics" },
              { name: "Admission", path: "/admission" },
              { name: "Mandatory Disclosure", path: "/mandatory-disclosure" },
            ].map((item) => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={location.pathname === item.path ? "active-link" : ""} 
                  onClick={closeMenu}
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="contact-cta" onClick={closeMenu}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      {open && <div className="menu-overlay" onClick={closeMenu}></div>}
    </header>
  );
}