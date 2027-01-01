import { useState } from "react";
import "./BookSeat.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
const hours = Array.from({ length: 15 }, (_, i) => i + 8); // 8 AM to 10 PM

export default function BookSeat() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const today = new Date().toLocaleDateString("en-CA");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setSending(true);
    setMessage("");
    try {
      const res = await fetch(`${API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setMessage("Your booking request has been received.");
      form.reset();
    } catch (err) {
      setMessage(err.message || "Booking failed. Try again.");
    }
    setSending(false);
  };

  return (
    <section id="book" className="placeholder-section book">
      <div className="book-card">
        <div className="book-info">
          <span className="eyebrow">RESERVATIONS • 8 AM – 11 PM</span>
          <h1>Book a Table</h1>
          <p>Pick a date and time, and we'll keep a table for you.</p>
          <div className="details">
            <p><span>Timings</span><strong>8 AM – 11 PM</strong></p>
            <p><span>Days</span><strong>Every day</strong></p>
            <p><span>Guests per booking</span><strong>Up to 10</strong></p>
          </div>
        </div>

        <form onSubmit={submit}>
          <div className="row two">
            <label>Guest name<input name="name" required /></label>
            <label>Phone or email<input name="contact" required /></label>
          </div>
          <div className="row three">
            <label>Date<input name="date" type="date" min={today} required /></label>
            <label>Time
              <select name="time">
                {hours.map((h) => (
                  <option key={h} value={`${String(h).padStart(2, "0")}:00`}>
                    {h % 12 || 12}:00 {h < 12 ? "AM" : "PM"}
                  </option>
                ))}
              </select>
            </label>
            <label>Guests
              <select name="guests">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
          </div>
          <label>Seating notes<textarea name="notes" rows="3" maxLength="300" /></label>
          <button disabled={sending}>{sending ? "Booking..." : "Book Table"}</button>
          <p role="status">{message}</p>
        </form>
      </div>
    </section>
  );
}