import { useState } from "react";
import "./Contact.css";
import business from "../data/business";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const whatsappNumber = business.whatsapp;

    const whatsappMessage = `
Hello Glow Beauty Studio!

I would like to book an appointment.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}
Message: ${formData.message || "No additional message"}

Thank you!
    `;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <div className="contact-content">

          <p className="section-subtitle">
            BOOK YOUR VISIT
          </p>

          <h2>
            Ready to Feel
            <span>Beautiful?</span>
          </h2>

          <p className="contact-description">
            Book your appointment with Glow Beauty Studio.
            Fill in the details and we'll receive your
            booking request directly on WhatsApp.
          </p>

          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-icon">☎</div>

              <div>
                <h4>Call Us</h4>
                <p>{business.phone}</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">⌖</div>

              <div>
                <h4>Visit Us</h4>
                <p>{business.address}</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">◷</div>

              <div>
                <h4>Opening Hours</h4>
                <p>Mon - Sun: 10:00 AM - 8:00 PM</p>
              </div>
            </div>

          </div>

        </div>

        <div className="booking-card">

          <h3>Book an Appointment</h3>

          <p>
            Tell us what you need and we'll get back to you.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">Your Name</label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="service">Select Service</label>

              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">
                  Choose a service
                </option>

                <option value="Hair Styling">
                  Hair Styling
                </option>

                <option value="Facial & Skin Care">
                  Facial & Skin Care
                </option>

                <option value="Bridal Makeup">
                  Bridal Makeup
                </option>

                <option value="Manicure & Pedicure">
                  Manicure & Pedicure
                </option>

                <option value="Hair Coloring">
                  Hair Coloring
                </option>

                <option value="Spa & Wellness">
                  Spa & Wellness
                </option>
              </select>
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="date">Preferred Date</label>

                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Preferred Time</label>

                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="message">
                Additional Message
              </label>

              <textarea
                id="message"
                name="message"
                placeholder="Anything you'd like us to know?"
                rows="4"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="booking-button">
              Book via WhatsApp
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;