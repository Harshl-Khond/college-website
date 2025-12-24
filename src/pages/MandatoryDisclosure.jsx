import "bootstrap/dist/css/bootstrap.min.css";
import "./MandatoryDisclosure.css";

export default function MandatoryDisclosure() {
  return (
    <div className="disclosure-wrapper">
      {/* ================= OFFICIAL HEADER ================= */}
      <div className="disclosure-header">
        <div className="container">
          <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
            <div className="ugc-seal">UGC</div>
            <h1 className="display-5 fw-bold mb-0">Mandatory Disclosure</h1>
          </div>
          <p className="lead opacity-75">In compliance with University Grants Commission (UGC) Regulations</p>
          <div className="last-updated">Last Updated: December 2025</div>
        </div>
      </div>

      <div className="container my-5">
        <div className="row g-4">
          
          {/* ================= LEFT SIDE: GENERAL INFO ================= */}
          <div className="col-lg-7">
            <section className="disclosure-card shadow-sm mb-4">
              <div className="card-accent-header">
                <h4 className="mb-0">I. General Information</h4>
              </div>
              <div className="p-4">
                <table className="table disclosure-info-table">
                  <tbody>
                    <tr>
                      <td className="label">Name of Institution</td>
                      <td className="value">ABC College of Arts, Commerce & Science</td>
                    </tr>
                    <tr>
                      <td className="label">Address</td>
                      <td className="value">City, State – India, Pin: 000000</td>
                    </tr>
                    <tr>
                      <td className="label">Establishment</td>
                      <td className="value">Year 19XX</td>
                    </tr>
                    <tr>
                      <td className="label">Affiliating University</td>
                      <td className="value">XYZ University, State</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="disclosure-card shadow-sm">
              <div className="card-accent-header">
                <h4 className="mb-0">II. Courses & Infrastructure</h4>
              </div>
              <div className="p-4">
                <div className="row g-4">
                  <div className="col-md-6">
                    <h6 className="fw-bold text-maroon border-bottom pb-2">Academic Programs</h6>
                    <ul className="disclosure-list">
                      <li>B.A. (Civil Services)</li>
                      <li>B.Com (Regular)</li>
                      <li>B.Sc (Computer Science)</li>
                      <li>M.A. (Public Admin)</li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold text-maroon border-bottom pb-2">Physical Assets</h6>
                    <ul className="disclosure-list">
                      <li>Central Library (Digital & Print)</li>
                      <li>ICT Enabled Classrooms</li>
                      <li>High-Speed Wi-Fi Campus</li>
                      <li>Advanced Computer Labs</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ================= RIGHT SIDE: COMPLIANCE & ACCREDITATION ================= */}
          <div className="col-lg-5">
            <div className="disclosure-card accreditation-card shadow-sm mb-4">
              <div className="p-4 text-center">
                <div className="accreditation-badge mb-3">NAAC Accredited</div>
                <h5>Quality Assurance</h5>
                <p className="small text-muted">The institution maintains a dedicated IQAC (Internal Quality Assurance Cell) to monitor and enhance academic standards.</p>
                <div className="d-grid">
                  <button className="btn btn-maroon btn-sm">Download IQAC Reports</button>
                </div>
              </div>
            </div>

            <div className="disclosure-card shadow-sm">
              <div className="card-accent-header">
                <h4 className="mb-0">III. Faculty Statistics</h4>
              </div>
              <div className="p-4">
                <div className="stats-box text-center">
                  <h2 className="text-maroon fw-bold">45+</h2>
                  <p className="mb-0 text-muted">Total Faculty Members</p>
                  <hr />
                  <div className="d-flex justify-content-between px-3">
                    <span>Ph.D. Holders</span>
                    <strong className="text-maroon">18</strong>
                  </div>
                  <div className="d-flex justify-content-between px-3 mt-2">
                    <span>Assistant Prof.</span>
                    <strong className="text-maroon">27</strong>
                  </div>
                </div>
                <p className="mt-3 mb-0 small text-center text-muted">
                  Full department-wise faculty list is available at the administrative office upon request.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* ================= COMPLIANCE FOOTNOTE ================= */}
        <div className="alert alert-disclosure mt-5">
          <div className="d-flex align-items-center gap-3">
            <span className="info-icon">i</span>
            <p className="mb-0 small">
              This disclosure is maintained as per the guidelines of <strong>UGC Section 2(f) & 12(B)</strong>. 
              The institution is committed to ethical governance and educational transparency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}