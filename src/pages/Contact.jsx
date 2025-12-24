import "bootstrap/dist/css/bootstrap.min.css";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-wrapper">
      {/* ================= HERO HEADER ================= */}
      <section className="contact-hero">
        <div className="container text-center">
          <span className="contact-label">Get In Touch</span>
          <h1 className="display-4 fw-bold">Contact Our Campus</h1>
          <p className="lead mx-auto">
            Have questions? Our dedicated helpdesks and support teams are here to assist you 
            with admissions, grievances, and general enquiries.
          </p>
        </div>
      </section>

      <div className="container contact-main-content">
        <div className="row g-5">
          
          {/* ================= LEFT SIDE: CONTACT INFO ================= */}
          <div className="col-lg-5">
            <div className="info-column">
              
              <div className="contact-card mb-4 shadow-sm">
                <div className="card-icon">📍</div>
                <div className="card-details">
                  <h5>College Address</h5>
                  <p>ABC College of Arts, Commerce & Science<br />City, State – PIN, India</p>
                </div>
              </div>

              <div className="contact-card mb-4 shadow-sm">
                <div className="card-icon">📞</div>
                <div className="card-details">
                  <h5>General Enquiry</h5>
                  <p>+91 XXXXXXXXXX<br />info@college.edu</p>
                  <span className="office-hours">9:30 AM – 5:30 PM (Working Days)</span>
                </div>
              </div>

              <div className="contact-card helpdesk-special mb-4 shadow-sm">
                <div className="card-icon">🎓</div>
                <div className="card-details">
                  <h5>Admission Helpdesk</h5>
                  <p>+91 XXXXXXXXXX<br />admission@college.edu</p>
                </div>
              </div>

              <div className="grievance-box p-4 rounded-4">
                <h5 className="text-maroon fw-bold mb-3">Grievance Redressal</h5>
                <div className="d-flex flex-column gap-2">
                  <small><strong>Grievance Cell:</strong> grievance@college.edu</small>
                  <small><strong>ICC / Women Cell:</strong> icc@college.edu</small>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: FORM ================= */}
          <div className="col-lg-7">
            <div className="form-container shadow-lg p-4 p-md-5 rounded-4 bg-white">
              <h3 className="mb-4 fw-bold text-maroon">Quick Enquiry</h3>
              <form className="modern-contact-form">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" placeholder="John Doe" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-control" placeholder="john@example.com" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Subject</label>
                    <select className="form-select">
                      <option>General Enquiry</option>
                      <option>Admission Query</option>
                      <option>Technical Support</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Message</label>
                    <textarea className="form-control" rows="5" placeholder="How can we help you?"></textarea>
                  </div>
                  <div className="col-12 mt-4">
                    <button type="button" className="btn btn-maroon-submit w-100 py-3">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* ================= MAP SECTION ================= */}
        <section className="my-5 pt-5">
          <div className="section-title mb-4">
            <h2 className="text-maroon">Our Location</h2>
            <div className="gold-line"></div>
          </div>
          <div className="map-container-modern rounded-4 overflow-hidden shadow">
            <iframe
              title="College Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15227.147254580193!2d73.30872615!3d17.000109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be982e057f5899b%3A0xc0747e9238384180!2sRatnagiri%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              loading="lazy"
              className="w-100 h-100 border-0"
              style={{ minHeight: "450px" }}
            ></iframe>
          </div>
        </section>

        {/* ================= SOCIAL CONNECT ================= */}
        <div className="social-footer py-5 text-center">
          <h4 className="mb-4">Connect With Us On Social Media</h4>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#" className="social-pill facebook">📘 Facebook</a>
            <a href="#" className="social-pill twitter">🐦 Twitter</a>
            <a href="#" className="social-pill instagram">📸 Instagram</a>
            <a href="#" className="social-pill linkedin">🔗 LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}