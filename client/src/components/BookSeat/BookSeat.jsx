import { useState } from "react";
import "./BookSeat.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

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
      <h1>Book Your Seat</h1>
      <form onSubmit={submit}>
        <input name="name" placeholder="Your name" required />
        <input name="phone" type="tel" placeholder="10-digit phone" pattern="[0-9]{10}" required />
        <input name="date" type="date" min={today} aria-label="Date" required />
        <input name="time" type="time" aria-label="Time" required />
        <input name="guests" type="number" min="1" max="10" placeholder="Guests" required />
        <button disabled={sending}>{sending ? "Booking..." : "Book"}</button>
      </form>
      <p role="status">{message}</p>
    </section>
  );
}