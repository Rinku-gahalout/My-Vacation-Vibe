import { useState } from 'react';
import { faqs } from '../data/content';
import SectionTitle from './SectionTitle';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-section">
      <div className="container" style={{ maxWidth: 850 }}>
        <SectionTitle eyebrow="FAQ" title="Frequently Asked Questions" />
        {faqs.map((f, i) => (
          <div className={`faq-item ${open === i ? 'open' : ''}`} key={f.q}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}
              <i className={`bi ${open === i ? 'bi-dash-lg' : 'bi-plus-lg'}`}></i>
            </button>
            {open === i && <p>{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
