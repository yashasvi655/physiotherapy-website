
function ServiceCard({ number, title, description, icon }) {
  return (
    <div className="service-card">

      <div className="service-icon">
        {icon}
      </div>

      <span className="service-number">
        {number}
      </span>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="service-arrow">↗</span>

    </div>
  );
}

export default ServiceCard;
