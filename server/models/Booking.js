import mongoose from "mongoose";

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true, match: /^(\d{10}|[^\s@]+@[^\s@]+\.[^\s@]+)$/ },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/, validate: (d) => d >= today() },
    time: { type: String, required: true, match: /^(0[89]|1\d|2[0-2]):00$/ },
    guests: { type: Number, required: true, min: 1, max: 10 },
    notes: { type: String, maxlength: 300, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);