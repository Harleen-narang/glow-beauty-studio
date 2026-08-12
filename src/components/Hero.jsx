import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-container">

        <div className="hero-content">

          <p className="hero-subtitle">
            BEAUTY • CONFIDENCE • YOU
          </p>

          <h1>
            Where Your Beauty
            <span> Begins.</span>
          </h1>

          <p className="hero-description">
            Experience premium beauty and wellness services
            designed to make you feel confident, beautiful,
            and completely yourself.
          </p>

          <div className="hero-buttons">

            <a href="#contact" className="primary-button">
              Book Appointment
            </a>

            <a href="#services" className="secondary-button">
              Explore Services
            </a>

          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"
            alt="Beauty salon"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;