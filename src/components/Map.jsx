
import "./Map.css";

function Map() {
    return (
        <section className="clinic-location">
            <div className="container">

                <div className="location-content">
                    <div className="location-map">
                        <iframe
                            src="https://www.google.com/maps?q=Sector+18,+Noida&output=embed"
                            loading="lazy"
                            title="Clinic Location"
                            allowFullScreen
                        />
                    </div>

                    <div className="location-address">
                        <span>📍</span>
                        <h3>Clinic Location</h3>
                        <p>
                            45 Wellness Avenue, Sector 18,
                            Noida, Uttar Pradesh 201301
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Map;
