
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Hair Styling",
    description:
      "Beautiful cuts, styling and treatments to give your hair the perfect finish.",
    price: "₹800",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=700",
  },
  {
    number: "02",
    title: "Facial & Skin Care",
    description:
      "Refresh your skin with relaxing facials and personalized skincare treatments.",
    price: "₹1,000",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700",
  },
  {
    number: "03",
    title: "Bridal Makeup",
    description:
      "Elegant bridal looks designed to make your special moments unforgettable.",
    price: "₹3,000",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700",
  },
  {
    number: "04",
    title: "Manicure & Pedicure",
    description:
      "Give your hands and feet the care, beauty and attention they deserve.",
    price: "₹700",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700",
  },
  {
    number: "05",
    title: "Hair Coloring",
    description:
      "Discover your perfect shade with professional and customized coloring.",
    price: "₹1,500",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700",
  },
  {
    number: "06",
    title: "Spa & Wellness",
    description:
      "Relax, recharge and enjoy treatments created for your complete wellbeing.",
    price: "₹1,200",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700",
  },
];

function Services() {
  return (
    <section id="services" className="services">
      <div className="services-container">

        <div className="services-heading">
          <div className="heading-label">
            <span></span>
            OUR SERVICES
            <span></span>
          </div>

          <h2>
            The Art of
            <span> Beauty & Self Care</span>
          </h2>

          <p>
            Discover thoughtfully designed beauty treatments
            that bring out your natural beauty and help you
            feel your absolute best.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>

              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                />

                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <div className="service-content">

                <div className="service-title-row">
                  <h3>{service.title}</h3>
                  <span className="service-price">
                    From {service.price}
                  </span>
                </div>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Explore Service
                  <span>↗</span>
                </a>

              </div>
            </div>
          ))}
        </div>

        <div className="services-bottom">
          <p>Ready to feel beautiful?</p>
          <a href="#contact">Book Your Appointment ↗</a>
        </div>

      </div>
    </section>
  );
}

export default Services;
