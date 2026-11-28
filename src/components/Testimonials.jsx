import { testimonials } from '../data/content';
import SectionTitle from './SectionTitle';

export default function Testimonials() {
  return (
    <section className="py-section">
      <div className="container">
        <SectionTitle eyebrow="Reviews" title="What Our Travellers Say" subtitle="Real experiences from happy customers" />
        <div className="row g-4">
          {testimonials.map((r) => (
            <div className="col-md-6 col-lg-3" key={r.name}>
              <div className="review-card h-100">
                <i className="bi bi-quote quote"></i>
                <div className="stars mb-2">{[...Array(5)].map((_, i) => <i key={i} className="bi bi-star-fill"></i>)}</div>
                <p>{r.text}</p>
                <div className="d-flex align-items-center gap-3 mt-auto">
                  <span className="avatar">{r.name[0]}</span>
                  <div>
                    <h6 className="mb-0">{r.name}</h6>
                    <small className="text-muted">{r.trip}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
