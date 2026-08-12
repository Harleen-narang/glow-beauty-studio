import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* <section id="home" className="placeholder-section">
          <h1>Glow Beauty Studio</h1>
          <p>Beauty & Wellness</p>
        </section> */}
         <Hero />

        {/* <section id="about" className="placeholder-section">
          <h2>About Us</h2>
        </section> */}
         <About />
        {/* <section id="services" className="placeholder-section">
          <h2>Our Services</h2>
        </section> */}
        <Services />

        {/* <section id="gallery" className="placeholder-section">
          <h2>Gallery</h2>
        </section> */}
        <Gallery />
        <Testimonials />
        <CTA />
        {/* <section id="contact" className="placeholder-section">
          <h2>Contact Us</h2>
        </section> */}
         <Contact />

         <Footer />
      </main>
    </>
  );
}

export default App;