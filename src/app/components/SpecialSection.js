import { MdDeliveryDining } from "react-icons/md";
import menu from '@/data/menu.json';

export default function SpecialSection() {
  let especial_menu = menu.slice(0, 3);
  return (
    <section className="special-section">
      <div className='container'>
        <div className="section-title">
          <h1>This week's specials!</h1>
          <a className='btn primary-emphasis large' href="/menu">Online Menu</a>
        </div>
        <div className="card-grip">
          {especial_menu.map((item) => (
            <div key={item.id} className="card card-highlight">
              <img className='card-image' src={`/images/dishes/${item.image}`} alt={item.name} />
              <div className='card-content'>
                <div className='card-title'>
                  <text>{item.name}</text>
                  <div className="card-prize">${item.price}</div>
                </div>
                <p>{item.description}</p>
              </div>
              <div className='card-footer'>
                <button className='btn full-width'>
                  <text>Order Delivery</text>
                  <MdDeliveryDining size={25} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
