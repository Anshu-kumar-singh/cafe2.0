import { Router } from "express";
import mongoose from "mongoose";
import MenuItem from "../models/MenuItem.js";
import Order from "../models/Order.js";

const router = Router();

router.post("/", async (req, res) => {
  const { customerName, phone, items } = req.body ?? {};

  const valid =
    Array.isArray(items) &&
    items.length > 0 &&
    items.every(
      (i) =>
        mongoose.isValidObjectId(i?.id) &&
        Number.isInteger(i.quantity) &&
        i.quantity >= 1 &&
        i.quantity <= 20
    );
  if (!valid) return res.status(400).json({ message: "Invalid items" });

  // Prices come from the database, never from the browser
  const found = await MenuItem.find({ _id: { $in: items.map((i) => i.id) }, available: true });
  const menu = new Map(found.map((m) => [m.id, m]));
  if (!items.every((i) => menu.has(i.id))) {
    return res.status(400).json({ message: "An item is unavailable" });
  }

  const lines = items.map((i) => {
    const m = menu.get(i.id);
    return { menuItem: m._id, name: m.name, price: m.price, quantity: i.quantity };
  });
  const total = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  try {
    const order = await Order.create({ customerName, phone, items: lines, total });
    res.status(201).json({ id: order._id, total, status: order.status });
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    res.status(400).json({ message: "Enter a name and a 10-digit phone number" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const order =
    mongoose.isValidObjectId(id) &&
    (await Order.findById(id).select("items total status createdAt"));
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
});

export default router;