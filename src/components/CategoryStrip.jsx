import { waLink } from '../data/site';
import { categories } from '../data/content';
import SectionTitle from './SectionTitle';

export default function CategoryStrip() {
  return (
    <section className="py-section pt-hero">
      <div className="container">
        <SectionTitle eyebrow="Travel Styles" title="Find Your Perfect Holiday" subtitle="Whatever your travel style, we have a package that fits." />
        <div className="row g-3 g-md-4">
          {categories.map((c) => (
            <div className="col-6 col-md-3" key={c.name}>
              <a href={waLink(`Hello, I am looking for a ${c.name} holiday package.`)} target="_blank" rel="noreferrer" className="cat-card">
                <i className={`bi ${c.icon}`}></i>
                <span>{c.name}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
