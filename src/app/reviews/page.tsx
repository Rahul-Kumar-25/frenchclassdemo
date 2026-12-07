export default function ReviewsPage() {
  return (
    <div className="page on" id="reviews">
      <section>
        <div className="wrap narrow">
          <h1>What our students say</h1>
          <p className="muted">
            Add real student reviews here once you have them. Each review works
            best with a name, city and the course taken.
          </p>
          <div className="quote">
            <p>“Student review goes here.”</p>
            <small className="muted">Student name, city · Course</small>
          </div>
          <br />
          <div className="quote">
            <p>“Student review goes here.”</p>
            <small className="muted">Student name, city · Course</small>
          </div>
        </div>
      </section>
    </div>
  );
}
