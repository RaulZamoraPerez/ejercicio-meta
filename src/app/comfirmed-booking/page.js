"use client";
import "@/app/css/pages/comfirmed-booking.css";

export default function ComfirmedBookingPage(props) {

  const json_string = localStorage.getItem("bookingData");
  let json_data = {
    name: "John Doe",
    date: "2026-05-06",
    time: "19:00",
    guests: 4,
    occasion: "Birthday",
  };
  if (json_string) {
    try {
      json_data = JSON.parse(json_string);
    } catch (error) {
      console.error("Error parsing booking data:", error);
    }
  }
  console.log("Received booking data:", json_data);

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="container comfirmed-container">
      <h1>Booking Confirmed!</h1>
      <p>Your reservation has been successfully submitted. Here are the details:</p>
      <ul>
        <li><strong>Name:</strong> {json_data.name}</li>
        <li><strong>Date:</strong> {json_data.date}</li>
        <li><strong>Time:</strong> {json_data.time}</li>
        <li><strong>Number of Guests:</strong> {json_data.guests}</li>
        <li><strong>Occasion:</strong> {json_data.occasion}</li>
      </ul>
      <a className="btn primary-emphasis" onClick={goBack}>
        Make Another Reservation
      </a>
    </div>
  );
};
