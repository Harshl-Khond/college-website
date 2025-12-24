import "bootstrap/dist/css/bootstrap.min.css";
import "./Academics.css";

export default function Academics() {
  const ugPrograms = [
    { name: "B.A. (Civil Services)", duration: "3 Years", intake: "120 Seats", mode: "Regular" },
    { name: "B.Com", duration: "3 Years", intake: "120 Seats", mode: "Regular" },
  ];

  return (
    <div className="academics-wrapper">
      {/* ================= HERO HEADER ================= */}
      <header className="academics-hero">
        <div className="container text-center">
          <span className="top-label">Excellence in Education</span>
          <h1 className="display-4 fw-bold">Academic Excellence</h1>
          <p className="lead mx-auto">
            Empowering students through rigorous programs, innovative teaching, and a global evaluation framework.
          </p>
        </div>
      </header>

      <div className="container py-5">
        
        {/* ================= PROGRAMS SECTION ================= */}
        <section className="mb-5 pb-4">
          <div className="section-title-box mb-5">
            <h2>Academic Programs Offered</h2>
            <div className="title-line"></div>
          </div>

          <div className="program-table-container mb-5 shadow-sm">
            <h4 className="table-caption">Undergraduate Programs (UG)</h4>
            <div className="table-responsive">
              <table className="table academics-custom-table">
                <thead>
                  <tr>
                    <th>Program Name</th>
                    <th>Duration</th>
                    <th>Intake Capacity</th>
                    <th>Mode</th>
                  </tr>
                </thead>
                <tbody>
                  {ugPrograms.map((prog, i) => (
                    <tr key={i}>
                      <td className="fw-bold text-maroon">{prog.name}</td>
                      <td>{prog.duration}</td>
                      <td><span className="badge-seats">{prog.intake}</span></td>
                      <td>{prog.mode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="program-table-container shadow-sm">
            <h4 className="table-caption">Postgraduate Programs (PG)</h4>
            <div className="table-responsive">
              <table className="table academics-custom-table">
                <thead>
                  <tr>
                    <th>Program Name</th>
                    <th>Duration</th>
                    <th>Intake Capacity</th>
                    <th>Mode</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-bold text-maroon">M.A. (Public Administration)</td>
                    <td>2 Years</td>
                    <td><span className="badge-seats">60 Seats</span></td>
                    <td>Regular</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ================= ELIGIBILITY & ADMISSION ================= */}
        <section className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="info-card h-100">
              <h3 className="mb-4">Eligibility Criteria</h3>
              <div className="eligibility-item">
                <h6>B.A. (Civil Services)</h6>
                <p>10+2 Pass from any recognized board.</p>
              </div>
              <div className="eligibility-item">
                <h6>B.Com</h6>
                <p>10+2 Pass with Commerce or equivalent.</p>
              </div>
              <div className="eligibility-item border-0">
                <h6>M.A. (Public Administration)</h6>
                <p>Graduation from a recognized university.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="info-card dark h-100">
              <h3 className="mb-4 text-gold">Admission Process</h3>
              <p>Selection is based strictly on <strong>Merit</strong> and <strong>University Norms</strong>.</p>
              <div className="step-process mt-4">
                <div className="step"><span>1</span> Registration & Form Submission</div>
                <div className="step"><span>2</span> Merit List Generation</div>
                <div className="step"><span>3</span> Document Verification</div>
                <div className="step"><span>4</span> Fee Payment & Confirmation</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TEACHING METHODS ================= */}
        <section className="mb-5 py-5 text-center">
          <h2 className="mb-5">Teaching-Learning Ecosystem</h2>
          
          <div className="row g-4 mt-4">
            {[
              { icon: "🎓", title: "Interactive Learning", desc: "Digital classrooms & workshops." },
              { icon: "📝", title: "Continuous Evaluation", desc: "Internal tests & assignments." },
              { icon: "🤝", title: "Mentorship", desc: "One-on-one academic counseling." },
              { icon: "🏢", title: "Industry Interface", desc: "Guest lectures by experts." }
            ].map((item, i) => (
              <div key={i} className="col-md-3">
                <div className="method-card">
                  <div className="method-icon">{item.icon}</div>
                  <h5>{item.title}</h5>
                  <p className="small text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= STUDENT SUPPORT ================= */}
        <section className="support-strip p-5 rounded-4 text-white">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h3>Student Academic Support</h3>
              <p className="mb-0">ICT-Enabled Classrooms | Smart Library | Career Guidance | Competitive Exam Cell</p>
            </div>
            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <button className="btn btn-gold btn-lg">View Calendar</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}