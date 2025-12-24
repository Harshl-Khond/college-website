import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Header */}
      <Navbar />

      {/* Main Content */}
      <main className="container-fluid px-3 px-md-5 py-4 flex-grow-1">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
