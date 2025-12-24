import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-wrapper">
      {/* ================= HERO SECTION ================= */}
      <section className="hero-slider">
        <div
          id="collegeCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >
          <div className="carousel-inner">
            {/* Slide 1 */}
            <div className="carousel-item active">
              <div className="hero-overlay"></div>
              <img src="/hero1.jpg" className="hero-img" alt="Campus View" />
              <div className="carousel-caption">
                <h1 className="display-4 fw-bold">Nurturing Future Administrators</h1>
                <p className="lead">Join the premier institute for Civil Services preparation in Hingoli.</p>
                <a href="/admission" className="btn btn-gold btn-lg mt-3">Apply Now 2025-26</a>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="hero-overlay"></div>
              <img src="/hero2.jpg" className="hero-img" alt="Library" />
              <div className="carousel-caption">
                <h1 className="display-4 fw-bold">Academic Excellence</h1>
                <p className="lead">Dedicated guidance for UPSC, MPSC, and Degree examinations.</p>
                <a href="/academics" className="btn btn-gold btn-lg mt-3">Explore Courses</a>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#collegeCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#collegeCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </section>

      {/* ================= QUICK STATS (NEW) ================= */}
      <div className="stats-bar py-4 bg-maroon text-white text-center">
        <div className="container">
          <div className="row g-4">
            <div className="col-6 col-md-3"><h3>500+</h3><p>Students</p></div>
            <div className="col-6 col-md-3"><h3>100%</h3><p>Commitment</p></div>
            <div className="col-6 col-md-3"><h3>UGC</h3><p>Recognized</p></div>
            <div className="col-6 col-md-3"><h3>2020</h3><p>Est. Year</p></div>
          </div>
        </div>
      </div>

      {/* ================= ABOUT SECTION ================= */}
      <section className="about-home py-5 container">
        <div className="row align-items-center g-5">
          <div className="col-lg-7">
            <h6 className="text-maroon fw-bold text-uppercase">Welcome to the Institution</h6>
            <h2 className="display-6 fw-bold mb-4">Shaping Tomorrow's Civil Servants</h2>
            <p className="about-text text-muted">
              Sant Namdev Prashashkiya Seva Padvi Mahavidyalaya is a specialized institution dedicated to 
              blending traditional degree education with intensive competitive exam preparation. 
              Affiliated with Kavi Kulguru Kalidas Sanskrit Vishwavidyalaya, our unique B.A. in Civil 
              Services ensures students don't have to choose between a degree and their administrative dreams.
            </p>
            <button className="btn btn-maroon mt-3">Read More About Us</button>
          </div>
          <div className="col-lg-5">
            <div className="about-img-box">
              <img src="/hero3.jpg" className="img-fluid rounded-3 shadow-lg" alt="About College" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= VISION & NOTICES (Two Columns) ================= */}
      <section className="bg-light-gray py-5">
        <div className="container">
          <div className="row g-5">
            {/* Mission/Vision Column */}
            <div className="col-lg-6">
              <div className="v-m-card shadow-sm p-4 mb-4 bg-white border-left-gold">
                <h4 className="fw-bold text-maroon mb-3">Our Vision</h4>
                <p>To be a center of excellence in higher education by nurturing academic brilliance and ethical values among students.</p>
              </div>
              <div className="v-m-card shadow-sm p-4 bg-white border-left-gold">
                <h4 className="fw-bold text-maroon mb-3">Our Mission</h4>
                <ul className="ps-3">
                  <li className="mb-2">Quality education through innovative teaching.</li>
                  <li className="mb-2">Promoting research & critical thinking.</li>
                  <li className="mb-2">Preparing students for national global challenges.</li>
                </ul>
              </div>
            </div>

            {/* Notice Board Column */}
            <div className="col-lg-6">
              <div className="notice-board shadow-sm bg-white rounded-3 overflow-hidden">
                <div className="bg-maroon text-white p-3 fw-bold d-flex justify-content-between">
                  Notice Board <span className="badge bg-gold text-dark">New</span>
                </div>
                <div className="notice-list p-2">
                  <marquee direction="up" scrollamount="3" height="250px" onMouseOver={(e) => e.target.stop()} onMouseOut={(e) => e.target.start()}>
                    <div className="notice-item p-3 border-bottom">
                      <p className="mb-1 text-maroon fw-bold">Admission Notification 2025-26</p>
                      <small className="text-muted">June 10, 2025</small>
                    </div>
                    <div className="notice-item p-3 border-bottom">
                      <p className="mb-1 text-maroon fw-bold">Semester Examination Time Table</p>
                      <small className="text-muted">June 05, 2025</small>
                    </div>
                    <div className="notice-item p-3 border-bottom">
                      <p className="mb-1 text-maroon fw-bold">MPSC/UPSC Guidance Workshop</p>
                      <small className="text-muted">June 01, 2025</small>
                    </div>
                  </marquee>
                </div>
                <div className="p-3 bg-light text-center">
                  <a href="/notices" className="text-maroon small fw-bold text-decoration-none">View All Announcements →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COURSES ================= */}
      <section className="container py-5 text-center">
        <h2 className="fw-bold mb-5 section-header">Popular Programs</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="program-card">
              <div className="icon-box">🎓</div>
              <h5>B.A. (Civil Services)</h5>
              <p>Specialized 3-year program for UPSC/MPSC aspirants.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="program-card">
              <div className="icon-box">🔬</div>
              <h5>General Arts & Sci</h5>
              <p>Comprehensive degree courses with expert faculty.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="program-card">
              <div className="icon-box">💼</div>
              <h5>Skill Development</h5>
              <p>Professional certificate courses for employability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRINCIPAL SECTION ================= */}
      <section className="bg-maroon py-5 text-white">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-3 text-center">
              <img src="/principal.jpg" className="principal-portrait shadow" alt="Principal" />
            </div>
            <div className="col-md-9">
              <h2 className="fw-bold text-gold">Principal's Message</h2>
              <p className="lead italic">"Education is the most powerful weapon which you can use to change the world."</p>
              <p>
                Our college is committed to producing not just graduates, but leaders who will serve the nation. 
                With a focus on disciplined learning and civil service training, we prepare you for life.
              </p>
              <h5 className="mt-4 mb-0 fw-bold">Dr. XYZ</h5>
              <small className="text-gold">Principal, SNPSPM</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}