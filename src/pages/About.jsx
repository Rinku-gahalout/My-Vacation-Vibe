import PageHeader from '../components/PageHeader';
import WhyChooseUs from '../components/WhyChooseUs';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import SectionTitle from '../components/SectionTitle';
import SmartImg from '../components/SmartImg';
import { team } from '../data/content';

const timeline = [
  { y: '2014', t: 'Started with a small office and a big love for travel.' },
  { y: '2017', t: 'Launched international holiday packages and visa services.' },
  { y: '2021', t: 'Crossed 2,500 happy travellers and 40 destinations.' },
  { y: '2024', t: 'Introduced fully customised honeymoon and luxury trips.' },
];

export default function About() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Your trusted travel partner" />

      <section className="py-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="about-img">
                <SmartImg src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000&q=80" alt="Travel planning" />
                <div className="about-badge"><b>10+</b><span>Years of Experience</span></div>
              </div>
            </div>
            <div className="col-lg-6">
              <span className="eyebrow">Who We Are</span>
              <h2 className="fw-bold mb-3">We Turn Your Holiday Dreams Into Reality</h2>
              <p className="text-muted">My Vacation Vibes is a travel company offering domestic and international holiday packages, honeymoon trips, group tours and visa assistance. Our team plans every detail so you can simply relax and enjoy the journey.</p>
              <p className="text-muted">From budget-friendly getaways to luxury escapes, every itinerary is designed with local expertise, verified partners and transparent pricing.</p>
              <div className="row g-3 mt-2">
                {['Customised itineraries', 'Verified hotels & partners', 'Transparent pricing', 'End-to-end support'].map((t) => (
                  <div className="col-sm-6" key={t}><i className="bi bi-check-circle-fill text-teal me-2"></i>{t}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section bg-sand">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="mv-card"><i className="bi bi-bullseye"></i><h4>Our Mission</h4><p>To make memorable travel simple, affordable and stress-free for every traveller.</p></div>
            </div>
            <div className="col-md-6">
              <div className="mv-card"><i className="bi bi-eye"></i><h4>Our Vision</h4><p>To be the most trusted travel brand, known for honest service and unforgettable experiences.</p></div>
            </div>
          </div>
        </div>
      </section>

      <Stats />
      <WhyChooseUs />

      <section className="py-section bg-sand">
        <div className="container" style={{ maxWidth: 800 }}>
          <SectionTitle eyebrow="Our Journey" title="How We Grew" />
          <div className="journey">
            {timeline.map((x) => (
              <div className="journey-item" key={x.y}><b>{x.y}</b><p>{x.t}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section">
        <div className="container">
          <SectionTitle eyebrow="Our Team" title="Meet The Travel Experts" subtitle="Passionate people behind your perfect trip" />
          <div className="row g-4">
            {team.map((m) => (
              <div className="col-6 col-lg-3" key={m.name}>
                <div className="team-card">
                  <SmartImg src={m.image} alt={m.name} />
                  <h5>{m.name}</h5>
                  <small>{m.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}
