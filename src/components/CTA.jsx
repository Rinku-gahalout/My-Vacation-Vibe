import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container text-center text-white">
        <h2>Ready For Your Dream Vacation?</h2>
        <p className="lead">Tell us your plan and get a free customised quote within hours.</p>
        <Link to="/contact" className="btn btn-orange btn-lg">Plan My Trip</Link>
      </div>
    </section>
  );
}
