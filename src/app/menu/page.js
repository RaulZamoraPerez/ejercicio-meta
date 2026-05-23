import { MdDeliveryDining } from "react-icons/md";
import menu from '@/data/menu.json';
import '../css/pages/menu.css';

export default function MenuPage() {
  return (
    <div className="container menu-container">
      <h1>Menu Page</h1>
      <div className="card-grip">
        {menu.map((item) => (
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
  );
}