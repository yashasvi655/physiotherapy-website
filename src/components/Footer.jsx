
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">

        <div className="footer-brand">
          <h2>PhysioCare</h2>
          <p>Move Better. Live Better.</p>
          <p>
            Helping you move freely and live
            a healthier, pain-free life.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Our Services</h3>
          <p>Sports Rehabilitation</p>
          <p>Back Pain Treatment</p>
          <p>Manual Therapy</p>
          <p>Posture Correction</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>Email: info@physiocare.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 PhysioCare. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
