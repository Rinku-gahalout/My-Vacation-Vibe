
import { useEffect, useRef } from 'react';
import { waLink } from '../data/site';
import newYearDeals from '../data/newYearDeals';
import './NewYearDeals.css';

export default function NewYearDeals() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const timer = setInterval(() => {
      const maxScroll = slider.scrollWidth - slider.clientWidth;

      if (slider.scrollLeft >= maxScroll - 10) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        slider.scrollBy({
          left: slider.querySelector('.ny-deal-card')?.offsetWidth + 20 || 320,
          behavior: 'smooth',
        });
      }
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const moveSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector('.ny-deal-card');
    const amount = card ? card.offsetWidth + 20 : 320;

    slider.scrollBy({
      left: direction * amount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="ny-deals-section" id="new-year-deals">

      {/* Moving Red Offer Ribbon */}
      <div className="ny-offer-ribbon">
        <div className="ny-ribbon-track">
          {[1, 2, 3, 4].map((item) => (
            <span key={item}>
              🎄 CHRISTMAS & NEW YEAR SPECIAL
              <strong> 20% OFF </strong>
              ✈️ BOOK YOUR DREAM HOLIDAY NOW
              <strong> LIMITED PERIOD OFFER </strong>
            </span>
          ))}
        </div>
      </div>

      <div className="container">

        {/* Section Heading */}
        <div className="ny-heading">
          <span className="eyebrow">🎅 Season of Celebration</span>

          <h2>
            Christmas & New Year
            <span> Holiday Deals</span>
          </h2>

          <p>
            Celebrate the festive season with unforgettable holidays.
            Explore our exclusive international travel packages and
            make your New Year truly special.
          </p>

          <div className="ny-main-offer">
            <span className="ny-gift-icon">🎁</span>
            <div>
              <strong>Get Flat 20% OFF</strong>
              <small>On selected Christmas & New Year holiday packages</small>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="ny-carousel-heading">
          <div>
            <h3>Explore Festive Packages</h3>
            <p>Choose your dream destination</p>
          </div>

          <div className="ny-carousel-controls">
            <button
              type="button"
              onClick={() => moveSlider(-1)}
              aria-label="Previous packages"
            >
              <i className="bi bi-arrow-left"></i>
            </button>

            <button
              type="button"
              onClick={() => moveSlider(1)}
              aria-label="Next packages"
            >
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        {/* Packages Carousel */}
        <div className="ny-deals-slider" ref={sliderRef}>
          {newYearDeals.map((deal) => (
            <div className="ny-deal-card" key={deal.id}>

              <div className="ny-deal-image">
                <img src={deal.image} alt={deal.name} loading="lazy" />

                <span className="ny-discount-badge">
                  20% OFF
                </span>

                <span className="ny-deal-tag">
                  {deal.badge}
                </span>
              </div>

              <div className="ny-deal-body">

                <span className="ny-deal-subtitle">
                  <i className="bi bi-geo-alt-fill"></i>
                  {deal.subtitle}
                </span>

                <h4>{deal.name}</h4>

                <p className="ny-deal-description">
                  {deal.description}
                </p>

                <div className="ny-highlights">
                  {deal.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>

                <div className="ny-price-row">
                  <div>
                    <small>Starting from</small>
                    <h3>{deal.price}<small> / person*</small></h3>
                  </div>
                  <span className="ny-gift">🎄</span>
                </div>

                <a
                  href={waLink(
                    `Hello, I am interested in the ${deal.name} Christmas and New Year package. Please share the itinerary, availability and 20% offer details.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="ny-book-btn"
                >
                  Enquire Now
                  <i className="bi bi-arrow-right"></i>
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
