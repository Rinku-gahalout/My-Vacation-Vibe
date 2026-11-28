import SectionTitle from './SectionTitle';

const items = [
  { icon: 'bi-cash-coin', title: 'Best Price Guarantee', text: 'Direct supplier rates with no hidden charges.' },
  { icon: 'bi-headset', title: '24/7 Trip Support', text: 'We are with you before, during and after your trip.' },
  { icon: 'bi-shield-check', title: 'Safe & Trusted', text: 'Verified hotels, partners and secure payments.' },
  { icon: 'bi-sliders', title: '100% Customisable', text: 'Itineraries tailored to your budget and interests.' },
  { icon: 'bi-passport', title: 'Visa Assistance', text: 'Expert guidance for popular destinations.' },
  { icon: 'bi-emoji-smile', title: '5000+ Happy Travellers', text: 'Loved by families, couples and groups.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-section">
      <div className="container">
        <SectionTitle eyebrow="Why Us" title="Why Travel With My Vacation Vibes" subtitle="We make planning simple so you can focus on making memories" />
        <div className="row g-4">
          {items.map((i) => (
            <div className="col-md-6 col-lg-4" key={i.title}>
              <div className="why-card">
                <div className="why-icon"><i className={`bi ${i.icon}`}></i></div>
                <div>
                  <h5>{i.title}</h5>
                  <p>{i.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
