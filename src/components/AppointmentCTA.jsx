
import { Link } from "react-router-dom";

function AppointmentCTA() {
  return (
    <section className="appointment-cta">
      <div className="container cta-content">

        <span>YOUR RECOVERY STARTS HERE</span>

        <h2>
          Ready to Start Your Recovery?
        </h2>

        <p>
          Take the first step towards a healthier,
          stronger and more active life.
        </p>

        <Link to="/contact" className="btn cta-btn">
          Book an Appointment
        </Link>

      </div>
    </section>
  );
}

export default AppointmentCTA;
