import BookingForm from "./components/BookingForm";
import "@/app/css/pages/booking.css";

export default function BookingPage() {
  return (
    <div className="container booking-container">
      <h1>Book a Table</h1>
      <div className="form-wrapper">
        <BookingForm />
      </div>
    </div>
  );
};
