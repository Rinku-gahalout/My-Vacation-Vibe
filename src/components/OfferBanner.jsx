import { Link } from 'react-router-dom';
import { waLink } from '../data/site';

export default function OfferBanner() {
  return (
    <section className="offer-banner">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-8 text-white">
            <span className="eyebrow light">Limited Time Offer</span>
            <h2>Get Up To 20% Off On Selected Holiday Packages</h2>
            <p className="mb-0">Book early and enjoy special prices on hotels, flights and sightseeing. Free customisation on every booking.</p>
          </div>
          <div className="col-lg-4 text-lg-end">
            <a href={waLink('Hello, I want to know about current holiday offers.')} target="_blank" rel="noreferrer" className="btn btn-light btn-lg me-2">
              <i className="bi bi-whatsapp text-success me-2"></i>Get Offer
            </a>
            <Link to="/contact" className="btn btn-outline-light btn-lg">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
