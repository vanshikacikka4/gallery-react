import { useState, useEffect } from "react";

function Home() {
  const images = [
    "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fGxhbmRzY2FwZXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxhbmRzY2FwZXxlbnwwfHwwfHx8MA%3D%3D",
    
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % images.length);
  };

  return (
    <div>
      <div className="Home">
        <h1>Welcome to Nature Gallery</h1>
      </div>

      <p className="Home1">Explore amazing nature photographs.</p>

      <div className="car">
        <button className="car-btn car-left" onClick={prevSlide}>
          ❮
        </button>

        <img
          src={images[current]}
          alt="Nature"
          className="car-image"
        />

        <button className="car-btn car-right" onClick={nextSlide}>
          ❯
        </button>
      </div>
    </div>
  );
}

export default Home;