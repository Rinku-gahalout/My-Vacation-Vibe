import SectionTitle from './SectionTitle';

const steps = [
  { icon: 'bi-search-heart', t: 'Choose A Package', d: 'Browse domestic and international tours or tell us your dream.' },
  { icon: 'bi-chat-dots', t: 'Talk To An Expert', d: 'Customise dates, hotels and activities with our travel experts.' },
  { icon: 'bi-credit-card', t: 'Confirm & Pay', d: 'Pay a small amount to lock your trip. Balance before departure.' },
  { icon: 'bi-airplane', t: 'Pack & Enjoy', d: 'Receive vouchers and tickets, then fly off for your holiday.' },
];

export default function HowItWorks() {
  return (
    <section className="py-section bg-sand">
      <div className="container">
        <SectionTitle eyebrow="Simple Process" title="How It Works" subtitle="Four easy steps to your dream holiday" />
        <div className="row g-4">
          {steps.map((s, i) => (
            <div className="col-md-6 col-lg-3" key={s.t}>
              <div className="step-card text-center">
                <span className="step-no">{i + 1}</span>
                <div className="step-icon"><i className={`bi ${s.icon}`}></i></div>
                <h5>{s.t}</h5>
                <p>{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
