import { Router } from "express";
import Booking from "../models/Booking.js";

const router = Router();

router.post("/", async (req, res) => {
  const { name, phone, date, time, guests } = req.body ?? {};
  try {
    const booking = await Booking.create({ name, phone, date, time, guests });
    res.status(201).json({ id: booking._id });
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    res.status(400).json({ message: "Please check your booking details" });
  }
});

export default router;