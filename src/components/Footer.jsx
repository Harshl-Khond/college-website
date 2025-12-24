import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* ================= TOP SECTION ================= */}
      <div className="footer-container">

        {/* COLLEGE INFO */}
        <div className="footer-col brand">
          <h2>Sant Namdev</h2>
          <h3>Prashashkiya Seva Padvi Mahavidyalaya</h3>

          <p>
            A premier institution dedicated to academic excellence,
            ethical values, and preparation for civil services and
            public administration.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/administration">Administration</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/admission">Admission</Link></li>
            <li><Link to="/mandatory-disclosure">Mandatory Disclosure</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Contact Us</h4>

          <p>📍 Basmath, Dist. Hingoli<br />Maharashtra – 431512</p>
          <p>📞 +91 98765 43210</p>
          <p>✉ info@snpmbasmath.edu</p>

          <div className="badges">
            <span>UGC Recognized</span>
            <span>NAAC Accredited</span>
          </div>
        </div>

      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Sant Namdev Prashashkiya Seva Padvi Mahavidyalaya.  
          All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}
