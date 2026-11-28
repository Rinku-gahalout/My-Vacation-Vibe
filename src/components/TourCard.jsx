import SmartImg from './SmartImg';
import { inr, waLink } from '../data/site';

export default function TourCard({ tour }) {
  const off = tour.oldPrice && tour.price ? Math.round(((tour.oldPrice - tour.price) / tour.oldPrice) * 100) : 0;
  const msg = `Hello, I am interested in ${tour.name} (${tour.duration}). Please share details.`;
  // Opens the package page on your main website (set `link` in data/tours.js)
  const href = tour.link || waLink(msg);

  return (
    <div className="tour-card h-100">
      <div className="tour-img">
        <SmartImg src={tour.image} alt={tour.name} />
        <span className={`type-pill ${tour.type}`}>{tour.type === 'domestic' ? 'Domestic' : 'International'}</span>
        {off > 0 && <span className="off-pill">{off}% OFF</span>}
        <div className="tour-img-bottom"><i className="bi bi-geo-alt-fill"></i> {tour.place}</div>
      </div>

      <div className="tour-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="small text-muted"><i className="bi bi-clock me-1"></i>{tour.duration}</span>
          <span className="rating"><i className="bi bi-star-fill"></i> {tour.rating} <small>({tour.reviews})</small></span>
        </div>
        <h5 className="tour-title"><span>{tour.name}</span></h5>
        <div className="tags mb-3">
          {tour.categories.map((c) => <span key={c}>{c}</span>)}
        </div>
        <ul className="mini-list">
          {tour.highlights.slice(0, 3).map((h) => <li key={h}><i className="bi bi-check2-circle"></i>{h}</li>)}
        </ul>
        <div className="tour-foot">
          <div>
            {tour.oldPrice && tour.price && <small className="old-price">{inr(tour.oldPrice)}</small>}
            <small className="text-muted d-block">Starting from</small>
            <div className="price">{tour.price ? inr(tour.price) : 'On Request'}</div>
          </div>
          <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn-sm">
            View Package
          </a>
        </div>
      </div>
    </div>
  );
}