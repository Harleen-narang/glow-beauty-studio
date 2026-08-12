import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80"
            alt="Beauty salon interior"
          />
        </div>

        <div className="about-content">

          <p className="section-subtitle">
            ABOUT US
          </p>

          <h2>
            More Than Beauty,
            <span>It's Your Confidence.</span>
          </h2>

          <p className="about-description">
            At Glow Beauty Studio, we believe beauty is about
            feeling confident, comfortable, and completely yourself.
            Our team is dedicated to providing personalized beauty
            experiences in a relaxing and welcoming environment.
          </p>

          <p className="about-description">
            From everyday beauty treatments to special occasions,
            we use quality products and professional techniques
            to help you look and feel your best.
          </p>

          <div className="about-features">

            <div className="feature">
              <span>✓</span>
              <p>Professional Stylists</p>
            </div>

            <div className="feature">
              <span>✓</span>
              <p>Premium Products</p>
            </div>

            <div className="feature">
              <span>✓</span>
              <p>Relaxing Environment</p>
            </div>

            <div className="feature">
              <span>✓</span>
              <p>Personalized Service</p>
            </div>

          </div>

          <a href="#services" className="about-button">
            Discover Our Services
          </a>

        </div>

      </div>
    </section>
  );
}

export default About;