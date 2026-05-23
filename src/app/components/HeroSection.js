import { BRAND_NAME, BRAND_PRESENCE, BRAND_HERO } from '../../constants';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className='container hero-container'>
        <div className="hero-wrapper">
          <h1>{BRAND_NAME}</h1>
          <h2>{BRAND_PRESENCE}</h2>
          <p>{BRAND_HERO}</p>
          <a className='btn primary-emphasis large' href="/booking">Reserve a Table</a>
        </div>
        <div className="hero-decor">
          <div className="hero-image">
            <img src="/images/restaurant_food.jpg" alt="Restaurant Food" />
          </div>
        </div>
      </div>
    </section>
  );
}
