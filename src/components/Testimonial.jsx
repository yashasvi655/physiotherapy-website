
function Testimonial({ name, review, treatment }) {
  return (
    <div className="testimonial-card">

      <div className="testimonial-stars">
        ★★★★★
      </div>

      <p className="testimonial-review">
        "{review}"
      </p>

      <h3>{name}</h3>

      <span>{treatment}</span>

    </div>
  );
}

export default Testimonial;
