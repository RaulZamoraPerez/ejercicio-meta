"use client";

import React, { useEffect, useState } from "react";
import { fetchAPI, submitAPI } from "../api";
import { useRouter } from "next/navigation";

export default function BookingForm() {
  const router = useRouter();
  const today = new Date();
  const todayFormatted = today.toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [date, setDate] = useState(todayFormatted);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("");

  // load available times when the component mounts and when the date changes
  useEffect(() => {
    const selectedDate = new Date(date);
    const times = fetchAPI(selectedDate);
    setAvailableTimes(times);
    setTime("");
  }, [date]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name,
      date,
      time,
      guests,
      occasion,
    };
    const response = submitAPI(formData);
    if (!response) {
      alert("Failed to submit reservation. Please try again.");
      return;
    }
    alert(
      `Your reservation for ${guests} guests on ${date} at ${time} for ${occasion} has been submitted!`
    );
    const json_string = JSON.stringify(formData);
    /* save in local storage */
    localStorage.setItem("bookingData", json_string);
    router.push("/comfirmed-booking");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div aria-label="Name">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required />
      </div>
      <div aria-label="Date">
        <label htmlFor="date">Date</label>
        <input type="date" id="date" value={date} min={todayFormatted} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div aria-label="Time">
        <label htmlFor="time">Time</label>
        <select id="time" value={time} onChange={(e) => setTime(e.target.value)} required>
          <option value="">Select a time</option>
          {availableTimes.map((availableTime) => (
            <option key={availableTime} value={availableTime}>
              {availableTime}
            </option>
          ))}
        </select>
      </div>
      <div aria-label="Number of Guests">
        <label htmlFor="guests">Number of Guests</label>
        <input type="number" id="guests" min="1" max="10" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
      </div>
      <div aria-label="Occasion">
        <label htmlFor="occasion">Occasion</label>
        <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          <option value="">Select an occasion</option>
          <option value="birthday">Birthday</option>
          <option value="anniversary">Anniversary</option>
          <option value="none">None</option>
        </select>
      </div>
      <button type="submit" className="btn primary">Submit</button>
    </form>
  );
}