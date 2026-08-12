import "./Testimonials.css";

const testimonials = [
  {
    name: "Priya Sharma",
    service: "Hair Styling",
    message:
      "Absolutely loved my experience. The staff was very friendly and my hairstyle turned out beautiful!",
  },
  {
    name: "Simran Kaur",
    service: "Facial & Skin Care",
    message:
      "The salon has such a relaxing atmosphere. My facial was amazing and my skin felt so fresh afterward.",
  },
  {
    name: "Neha Verma",
    service: "Bridal Makeup",
    message:
      "The makeup was exactly what I wanted. Professional service and beautiful results. Highly recommended!",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonials-container">

        <div className="testimonials-heading">
          <p className="section-subtitle">
            CLIENT LOVE
          </p>

          <h2>
            What Our Clients
            <span>Say About Us.</span>
          </h2>

          <p>
            We believe every client deserves to leave
            feeling confident, happy, and beautiful.
          </p>
        </div>

        <div className="testimonials-grid">

          {testimonials.map((testimonial) => (
            <div
              className="testimonial-card"
              key={testimonial.name}
            >

              <div className="stars">
                ★ ★ ★ ★ ★
              </div>

              <p className="testimonial-message">
                "{testimonial.message}"
              </p>

              <div className="testimonial-client">

                <div className="client-avatar">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.service}</p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;