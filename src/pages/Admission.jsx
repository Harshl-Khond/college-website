import "bootstrap/dist/css/bootstrap.min.css";
import "./Admission.css";

export default function Admission() {
  const programs = [
    { name: "B.A. (Civil Services)", level: "Undergraduate", intake: "120 Seats" },
    { name: "B.Com", level: "Undergraduate", intake: "120 Seats" },
    { name: "M.A. (Public Administration)", level: "Postgraduate", intake: "60 Seats" },
  ];

  const steps = [
    "Online/Offline Application Submission",
    "Document Verification at Campus",
    "Merit List Announcement",
    "Fee Payment & Enrollment",
    "Orientation & Commencement"
  ];

  return (
    <div className="admission-portal">
      {/* ================= HERO HEADER ================= */}
      <header className="admission-hero text-center text-white">
        <div className="container">
          <span className="badge-pill-gold mb-3">Admissions 2025-26</span>
          <h1 className="display-4 fw-bold">Begin Your Academic Journey</h1>
          <p className="lead mx-auto" style={{ maxWidth: '800px' }}>
            A transparent, merit-based gateway to excellence. Follow our streamlined process 
            to secure your future at our institution.
          </p>
          <div className="mt-4">
            <button className="btn btn-gold btn-lg me-3">Apply Now</button>
            <button className="btn btn-outline-light btn-lg">Download Prospectus</button>
          </div>
        </div>
      </header>

      <div className="container py-5">
        {/* ================= OVERVIEW & PROGRAMS ================= */}
        <section className="mb-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="text-maroon mb-4">Admission Overview</h2>
              <p className="text-muted lh-lg">
                Admissions are conducted strictly as per the norms of the 
                <strong> Government of Maharashtra</strong> and <strong>UGC</strong>. 
                We pride ourselves on a fair, inclusive, and strictly meritocratic 
                selection environment.
              </p>
              <div className="p-4 bg-maroon-soft border-start border-maroon border-5 rounded">
                <h5 className="text-maroon fw-bold">Reservation Policy</h5>
                <p className="mb-0 small">
                  Strict adherence to SC, ST, OBC, EWS, and PwD reservation norms as per 
                  state government guidelines.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="table-card shadow-lg">
                <div className="table-header bg-maroon p-3">
                  <h5 className="text-white mb-0">Current Seat Intake</h5>
                </div>
                <div className="table-responsive">
                  <table className="table admission-custom-table mb-0">
                    <thead>
                      <tr>
                        <th>Program</th>
                        <th>Level</th>
                        <th>Intake</th>
                      </tr>
                    </thead>
                    <tbody>
                      {programs.map((prog, i) => (
                        <tr key={i}>
                          <td className="fw-bold">{prog.name}</td>
                          <td><span className="level-tag">{prog.level}</span></td>
                          <td><strong className="text-maroon">{prog.intake}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ADMISSION STEPS ================= */}
        <section className="py-5">
          <h2 className="text-center text-maroon mb-5">Application Roadmap</h2>
          
          <div className="row g-4">
            {steps.map((step, i) => (
              <div key={i} className="col-md">
                <div className="step-card">
                  <div className="step-number">{i + 1}</div>
                  <p>{step}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= DOCUMENTS & ELIGIBILITY ================= */}
        <section className="row g-4 mb-5">
          <div className="col-lg-7">
            <div className="doc-checklist h-100 shadow-sm p-5">
              <h3 className="text-maroon mb-4">Required Documents</h3>
              <div className="row">
                {[
                  "10th & 12th Mark Sheets", 
                  "Graduation Degree (for PG)", 
                  "Transfer Certificate (TC)", 
                  "Caste Certificate", 
                  "Income Certificate", 
                  "Aadhaar Card copy", 
                  "Passport Size Photos"
                ].map((doc, i) => (
                  <div key={i} className="col-md-6 mb-3">
                    <div className="d-flex align-items-center">
                      <div className="check-icon me-2">✔</div>
                      <span className="text-muted">{doc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="eligibility-card h-100 bg-maroon text-white p-5">
              <h3 className="text-gold mb-4">Eligibility</h3>
              <div className="mb-4 pb-3 border-bottom border-white-50">
                <h5 className="text-gold-light">UG Programs</h5>
                <p className="small opacity-75">10+2 Pass from a recognized board in any stream (Commerce required for B.Com).</p>
              </div>
              <div>
                <h5 className="text-gold-light">PG Programs</h5>
                <p className="small opacity-75">Completed Graduation from a recognized University as per specific subject norms.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= HELPDESK & COMPLIANCE ================= */}
        <footer className="helpdesk-strip p-5 rounded shadow-sm text-center">
          <h3 className="text-maroon mb-3">Admission Helpdesk</h3>
          <div className="row justify-content-center g-4">
            <div className="col-md-3">
              <small className="d-block text-muted">Phone</small>
              <strong>+91 XXXXXXXXXX</strong>
            </div>
            <div className="col-md-3">
              <small className="d-block text-muted">Email</small>
              <strong>admission@college.edu</strong>
            </div>
            <div className="col-md-3">
              <small className="d-block text-muted">Hours</small>
              <strong>9:30 AM – 5:30 PM</strong>
            </div>
          </div>
          <hr className="my-4" />
          <div className="compliance-box p-3">
            <p className="mb-0 text-danger fw-bold">
              🚫 Zero Tolerance Policy Towards Ragging. Strict UGC compliance enforced.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}