
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-container">

        <div className="hero-content">
          <span className="hero-label">
            YOUR JOURNEY TO BETTER HEALTH
          </span>

          <h1>
            Move Better.
            <span> Live Better.</span>
          </h1>

          <p>
            Personalized physiotherapy for a healthier,
            stronger life. Let us help you move freely
            and live without limitations.
          </p>

          <Link to="/contact" className="btn">
            Book Appointment
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
            alt="Healthcare professional in a modern clinic"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
