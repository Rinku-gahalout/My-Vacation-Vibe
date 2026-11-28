import { useState } from 'react';
import tours from '../data/tours';
import { packageLinks } from '../data/content';
import TourCard from './TourCard';
import SectionTitle from './SectionTitle';

// Paragraph shown under the tabs. Edit the text here.
const intro = {
  international: {
    icon: 'bi-globe-americas',
    title: 'International Holiday Packages',
    text: 'Fly beyond borders with our international holiday packages. From the luxury of Dubai and the tropical beaches of Bali and Maldives to the Swiss Alps and the streets of Paris, every trip includes handpicked hotels, airport transfers, sightseeing and visa guidance. Perfect for honeymooners, families and friends who want a stress-free holiday abroad.',
  },
  domestic: {
    icon: 'bi-geo-alt-fill',
    title: 'Domestic Holiday Packages',
    text: 'Discover the beauty of India with our domestic packages. Enjoy the snow-covered valleys of Kashmir, the backwaters of Kerala, royal palaces of Rajasthan, the beaches of Goa and the high passes of Ladakh. Comfortable stays, private cabs and expert local guides make every journey smooth, affordable and memorable.',
  },
};

export default function FeaturedTours() {
  const [tab, setTab] = useState('international');
  const list = tours.filter((t) => t.type === tab).slice(0, 6);
  const info = intro[tab];

  return (
    <section className="py-section" id="packages">
      <div className="container">
        <SectionTitle eyebrow="Best Sellers" title="Popular Holiday Packages" subtitle="Carefully designed itineraries with the best hotels and experiences" />
        <div className="pill-tabs">
          <button className={tab === 'international' ? 'on' : ''} onClick={() => setTab('international')}>International Packages</button>
          <button className={tab === 'domestic' ? 'on' : ''} onClick={() => setTab('domestic')}>Domestic Packages</button>
        </div>

        <div className="tab-intro" key={tab}>
          <i className={`bi ${info.icon}`}></i>
          <div>
            <h4>{info.title}</h4>
            <p>{info.text}</p>
          </div>
        </div>

        <div className="row g-4">
          {list.map((t) => (
            <div className="col-md-6 col-lg-4" key={t.id}><TourCard tour={t} /></div>
          ))}
        </div>
        <div className="text-center mt-5">
          <a href={packageLinks[tab]} target="_blank" rel="noopener noreferrer" className="btn btn-outline-navy btn-lg">Get More {tab === 'domestic' ? 'Domestic' : 'International'} Packages</a>
        </div>
      </div>
    </section>
  );
}