import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";

export default function About() {
  const sections = [
    { id: "about", label: "Overview" },
    { id: "vision-mission", label: "Vision & Mission" },
    { id: "history", label: "Our Legacy" },
    { id: "governance", label: "Governance" },
    { id: "infrastructure", label: "Infrastructure" },
    { id: "values", label: "Core Values" },
  ];

  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page-wrapper">
      {/* ================= HERO SECTION ================= */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="container position-relative">
          <h1 className="display-3 fw-bold text-white">About Our Institution</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item"><a href="/" className="text-gold">Home</a></li>
              <li className="breadcrumb-item active text-white" aria-current="page">About Us</li>
            </ol>
          </nav>
        </div>
      </section>

      <div className="container-fluid py-5">
        <div className="row justify-content-center px-lg-5">
          
          {/* ================= STICKY SIDE NAV ================= */}
          <aside className="col-lg-3 d-none d-lg-block">
            <div className="sticky-sidebar">
              <h5 className="sidebar-title">Explore</h5>
              <ul className="nav flex-column side-menu">
                {sections.map((s) => (
                  <li key={s.id} className="nav-item">
                    <a href={`#${s.id}`} className={`nav-link ${active === s.id ? "active" : ""}`}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ================= CONTENT AREA ================= */}
          <div className="col-lg-8 content-area">
            
            {/* OVERVIEW */}
            <section id="about" className="scroll-section">
              <div className="card glass-card border-0">
                <div className="row g-0">
                  <div className="col-md-7 p-4">
                    <h6 className="text-maroon fw-bold text-uppercase ls-2">Establishment 1998</h6>
                    <h2 className="mb-4">Institution Overview</h2>
                    <p className="lead text-muted">Sant Namdev Prashashkiya Seva Padvi Mahavidyalaya is a beacon of higher education in Basmath.</p>
                    <p>Recognized by the UGC and affiliated with XYZ University, we focus on creating leaders through Arts, Commerce, and Science with an emphasis on ethics and academic brilliance.</p>
                  </div>
                  <div className="col-md-5">
                    <img src="/hero3.jpg" className="img-fluid rounded-end h-100 object-fit-cover" alt="Campus" />
                  </div>
                </div>
              </div>
            </section>

            {/* VISION & MISSION */}
            <section id="vision-mission" className="scroll-section py-5">
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="vision-box p-5 text-center h-100">
                    <div className="icon-circle mb-3"><i className="bi bi-eye"></i></div>
                    <h3>Our Vision</h3>
                    <p>To emerge as a center of excellence in higher education by nurturing brilliance and social responsibility.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mission-box p-5 h-100">
                    <h3>Our Mission</h3>
                    <ul className="list-unstyled custom-list">
                      <li>Quality education via innovative teaching.</li>
                      <li>Promoting research and critical thinking.</li>
                      <li>Inculcating ethical and moral values.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* HISTORY */}
            <section id="history" className="scroll-section py-5">
              <div className="history-timeline p-4">
                <h2 className="text-center mb-5">Our Rich History</h2>
                <div className="timeline-item">
                  <h4>1998</h4>
                  <p>Founded with a vision to serve the rural students of Hingoli district.</p>
                </div>
                <div className="timeline-item">
                  <h4>NAAC B+</h4>
                  <p>Recognized for quality standards with B+ Accreditation.</p>
                </div>
              </div>
            </section>

            {/* INFRASTRUCTURE PREVIEW */}
            <section id="infrastructure" className="scroll-section py-5">
                <div className="infra-banner text-white p-5 rounded shadow">
                    <h2>Modern Infrastructure</h2>
                    <p>Smart Classrooms • Digital Library • High-Tech Labs</p>
                    <a href="/infrastructure" className="btn btn-gold px-4 py-2 mt-3">View Facilities</a>
                </div>
            </section>

            {/* CORE VALUES */}
            <section id="values" className="scroll-section py-5">
               <h2 className="text-center mb-4">Core Values</h2>
               <div className="d-flex flex-wrap justify-content-center gap-3">
                  {['Integrity', 'Excellence', 'Inclusiveness', 'Innovation', 'Service'].map(val => (
                    <span key={val} className="value-badge">{val}</span>
                  ))}
               </div>
            </section>

          </div>
        </div>
      </div>
    </main>
  );
}