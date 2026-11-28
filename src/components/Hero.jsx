import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { destinations, packageLinks } from '../data/content';

const slides = [
  { img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=80', eyebrow: 'International Holidays', title: 'Escape To Tropical Paradise', text: 'Bali, Maldives, Thailand and more with handpicked hotels and hassle-free planning.', to: '#packages' },
  { img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80', eyebrow: 'Domestic Getaways', title: 'Discover Incredible India', text: 'Kashmir, Kerala, Rajasthan, Ladakh: unforgettable journeys closer to home.', to: '#packages' },
  { img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1800&q=80', eyebrow: 'Honeymoon Specials', title: 'Romantic Trips For Two', text: 'Private villas, candle light dinners and moments you will cherish forever.', to: '#packages' },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [type, setType] = useState('international');
  const [dest, setDest] = useState('');

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  // Search redirects to the selected destination page, or to the category page if no destination is chosen
  const submit = (e) => {
    e.preventDefault();
    const selected = destinations.find((d) => d.name === dest && d.type === type);
    window.location.href = selected ? selected.link : packageLinks[type];
  };

  const s = slides[i];
  const list = destinations.filter((d) => d.type === type);

  return (
    <section className="hero-wrap">
      {slides.map((sl, idx) => (
        <div key={idx} className={`hero-slide ${idx === i ? 'active' : ''}`}
          style={{ backgroundImage: `linear-gradient(105deg, rgba(8,28,48,.78), rgba(8,28,48,.25)), url(${sl.img})` }} />
      ))}

      <div className="container hero-content text-white">
        <span className="eyebrow light">{s.eyebrow}</span>
        <h1 key={i} className="hero-title">{s.title}</h1>
        <p className="lead hero-text">{s.text}</p>
        <div className="d-flex flex-wrap gap-3 mt-4">
          <a href={s.to} className="btn btn-orange btn-lg">Explore Packages</a>
          <Link to="/contact" className="btn btn-outline-light btn-lg">Plan My Trip</Link>
        </div>
        <div className="hero-dots">
          {slides.map((_, idx) => (
            <button key={idx} className={idx === i ? 'on' : ''} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`} />
          ))}
        </div>
      </div>

      <div className="container search-float">
        <form className="search-card" onSubmit={submit}>
          <div className="search-tabs">
            <button type="button" className={type === 'international' ? 'on' : ''} onClick={() => { setType('international'); setDest(''); }}>
              <i className="bi bi-globe-americas"></i> International
            </button>
            <button type="button" className={type === 'domestic' ? 'on' : ''} onClick={() => { setType('domestic'); setDest(''); }}>
              <i className="bi bi-geo-alt-fill"></i> Domestic
            </button>
          </div>
          <div className="row g-3 align-items-end">
            <div className="col-lg-9 col-md-8">
              <label>Destination</label>
              <select value={dest} onChange={(e) => setDest(e.target.value)}>
                <option value="">All destinations</option>
                {list.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div className="col-lg-3 col-md-4">
              <button className="btn btn-orange w-100 btn-lg"><i className="bi bi-search me-2"></i>Search Tours</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}