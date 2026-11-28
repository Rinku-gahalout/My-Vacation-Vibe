import { Link } from 'react-router-dom';
import { useState } from 'react';
import { site, waLink } from '../data/site';
import { destinations } from '../data/content';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);

  return (
    <footer className="travel-footer">
      <div className="newsletter">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-lg-6">
              <h4>Get Travel Deals In Your Inbox</h4>
              <p className="mb-0">Subscribe for exclusive offers and travel ideas.</p>
            </div>
            <div className="col-lg-6">
              <form className="news-form" onSubmit={(e) => { e.preventDefault(); setOk(true); setEmail(''); }}>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" />
                <button className="btn btn-orange">Subscribe</button>
              </form>
              {ok && <small className="text-warning">Thanks for subscribing!</small>}
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h3 className="footer-logo"><i className="bi bi-airplane-engines-fill"></i> {site.name}</h3>
            <p className="footer-text mt-3">Your trusted partner for domestic and international holiday packages, honeymoon trips, group tours and visa assistance.</p>
            <div className="footer-social">
              {Object.entries(site.socials).map(([k, v]) => (
                <a key={k} href={v} target="_blank" rel="noreferrer" aria-label={k}><i className={`bi bi-${k}`}></i></a>
              ))}
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5>Company</h5>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/blog">Travel Blog</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5>Domestic</h5>
            <ul className="footer-links">
              {destinations.filter((d) => d.type === 'domestic').map((d) => <li key={d.name}><a href={d.link} target="_blank" rel="noopener noreferrer">{d.name}</a></li>)}
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5>International</h5>
            <ul className="footer-links">
              {destinations.filter((d) => d.type === 'international').map((d) => <li key={d.name}><a href={d.link} target="_blank" rel="noopener noreferrer">{d.name}</a></li>)}
            </ul>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5>Contact</h5>
            <ul className="footer-contact">
              <li><i className="bi bi-geo-alt-fill"></i>{site.address}</li>
              <li><i className="bi bi-telephone-fill"></i>{site.phone}</li>
              <li><i className="bi bi-envelope-fill"></i>{site.email}</li>
            </ul>
            <a href={waLink('Hello!')} target="_blank" rel="noreferrer" className="btn btn-success btn-sm mt-1"><i className="bi bi-whatsapp"></i> WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container py-3">
          <div className="row align-items-center text-center text-md-start">
            <div className="col-md-6"><p className="mb-0">© {new Date().getFullYear()} {site.name}. All Rights Reserved.</p></div>
            <div className="col-md-6 text-md-end">
              <Link to="/privacy-policy">Privacy Policy</Link><span className="mx-2">|</span><Link to="/terms">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}