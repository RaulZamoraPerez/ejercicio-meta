import testimonies from '@/data/testimonials.json';
import { FaRegStar, FaStar } from "react-icons/fa";

export default function TestimonialSection() {
  let display_rating = (rating) => {
    return [0, 1, 2, 3, 4].map((index) => {
      return index < rating ? <FaStar key={index} className='star-on' /> : <FaRegStar key={index} className='star-off' />;
    });
  }
  return (
    <section className="testimonial-section">
      <div className='container'>
        <h1 className="section-title">Testimonials</h1>
        <div className="testimonial-grid">
          {testimonies.map((testimony) => (
            <div key={testimony.id} className="testimony-card">
              <div className="testimony-rating">
                {display_rating(testimony.rating)}
              </div>
              <div className="testimony-author">
                <img src={`/images/customers/${testimony.image}`} alt={testimony.author} />
                <text>{testimony.author}</text>
              </div>
              <p className="testimony-quote">"{testimony.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
