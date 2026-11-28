import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';
import FAQ from '../components/FAQ';
import { site } from '../data/site';

export default function ContactPage() {
  const info = [
    { i: 'bi-geo-alt-fill', t: 'Office Address', v: site.address },
    { i: 'bi-telephone-fill', t: 'Call Us', v: site.phone },
    { i: 'bi-envelope-fill', t: 'Email Us', v: site.email },
    { i: 'bi-clock-fill', t: 'Working Hours', v: site.hours },
  ];

  return (
    <>
      <PageHeader title="Contact Us" subtitle="We’d love to plan your next trip" />

      <section className="py-section">
        <div className="container">
          <div className="row g-4 mb-5">
            {info.map((c) => (
              <div className="col-sm-6 col-lg-3" key={c.t}>
                <div className="contact-card">
                  <div className="why-icon"><i className={`bi ${c.i}`}></i></div>
                  <h6>{c.t}</h6>
                  <span>{c.v}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4">
            <div className="col-lg-6"><div className="form-card"><EnquiryForm title="Send Us An Enquiry" /></div></div>
            <div className="col-lg-6">
              <div className="map-box">
                <iframe
                  title="Office location"
                  src="https://www.google.com/maps?q=New+Delhi&output=embed"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
