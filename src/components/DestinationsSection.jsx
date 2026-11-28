import { useState } from 'react';
import { destinations } from '../data/content';
import SectionTitle from './SectionTitle';
import SmartImg from './SmartImg';

export default function DestinationsSection({ showTabs = true, limit }) {
  const [tab, setTab] = useState('international');
  const list = destinations.filter((d) => (showTabs ? d.type === tab : true)).slice(0, limit || 99);

  return (
    <section className="py-section bg-sand">
      <div className="container">
        <SectionTitle eyebrow="Top Destinations" title="Where Do You Want To Go?" subtitle="Handpicked destinations loved by thousands of travellers" />

        {showTabs && (
          <div className="pill-tabs">
            <button className={tab === 'international' ? 'on' : ''} onClick={() => setTab('international')}>International</button>
            <button className={tab === 'domestic' ? 'on' : ''} onClick={() => setTab('domestic')}>Domestic</button>
          </div>
        )}

        <div className="row g-4">
          {list.map((d) => (
            <div className="col-6 col-lg-4 col-xl-2" key={d.name}>
              <a href={d.link} target="_blank" rel="noreferrer" className="dest-card">
                <SmartImg src={d.image} alt={d.name} />
                <div className="dest-overlay">
                  <small>{d.tag}</small>
                  <h5>{d.name}</h5>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}