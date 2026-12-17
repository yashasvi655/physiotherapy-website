
function DoctorCard({ name, specialization, experience, image }) {
  return (
    <div className="doctor-card">

      <div className="doctor-image">
        <img src={image} alt={name} />
      </div>

      <div className="doctor-info">
        <h3>{name}</h3>

        <p className="doctor-specialization">
          {specialization}
        </p>

        <p>{experience} experience</p>
      </div>

    </div>
  );
}

export default DoctorCard;
