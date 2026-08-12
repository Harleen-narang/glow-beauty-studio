import "./Services.css";

const services = [
  {
    number: "01",
    title: "Hair Styling",
    description:
      "Professional cuts, styling and treatments designed to give your hair the perfect look.",
    price: "From ₹800",
  },
  {
    number: "02",
    title: "Facial & Skin Care",
    description:
      "Relaxing facial treatments using quality products to leave your skin fresh and glowing.",
    price: "From ₹1,000",
  },
  {
    number: "03",
    title: "Bridal Makeup",
    description:
      "Beautiful bridal makeup tailored to your style for your most special moments.",
    price: "From ₹3,000",
  },
  {
    number: "04",
    title: "Manicure & Pedicure",
    description:
      "Complete hand and foot care with professional grooming and relaxing treatments.",
    price: "From ₹700",
  },
  {
    number: "05",
    title: "Hair Coloring",
    description:
      "Refresh your look with professional hair coloring and customized color treatments.",
    price: "From ₹1,500",
  },
  {
    number: "06",
    title: "Spa & Wellness",
    description:
      "Take time for yourself with relaxing treatments designed to refresh your body and mind.",
    price: "From ₹1,200",
  },
];

function Services() {
  return (
    <section id="services" className="services">

      <div className="services-container">

        <div className="services-heading">
          <p className="section-subtitle">
            OUR SERVICES
          </p>

          <h2>
            Beauty Treatments
            <span>Made For You.</span>
          </h2>

          <p>
            From everyday beauty care to special occasions,
            our services are designed to help you look and
            feel your best.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service) => (
            <div className="service-card" key={service.number}>

              <div className="service-top">
                <span className="service-number">
                  {service.number}
                </span>

                <span className="service-price">
                  {service.price}
                </span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="#contact">
                Book This Service →
              </a>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;