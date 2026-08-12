import "./Gallery.css";

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    title: "Hair Styling",
  },
  {
    image:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=800&q=80",
    title: "Beauty & Makeup",
  },
  {
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    title: "Skin Care",
  },
  {
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    title: "Nail Care",
  },
  {
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    title: "Salon Experience",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
    title: "Our Studio",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="gallery">

      <div className="gallery-container">

        <div className="gallery-heading">

          <div>
            <p className="section-subtitle">
              OUR GALLERY
            </p>

            <h2>
              A Glimpse of
              <span>Glow Beauty Studio.</span>
            </h2>
          </div>

          <p>
            Take a look at our work, our space, and the
            beauty experiences we create for our clients.
          </p>

        </div>

        <div className="gallery-grid">

          {galleryImages.map((item, index) => (
            <div
              className={`gallery-item gallery-item-${index + 1}`}
              key={item.title}
            >
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="gallery-overlay">
                <span>{item.title}</span>
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Gallery;