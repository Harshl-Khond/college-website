import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import MandatoryDisclosure from "./pages/MandatoryDisclosure";
import Administration from "./pages/Administration";
import Academics from "./pages/Academics";
import Admission from "./pages/Admission";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/administration" element={<Administration />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact" element={<Contact />} />



          <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
