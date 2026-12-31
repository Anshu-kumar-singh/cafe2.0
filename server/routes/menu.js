import { Router } from "express";
import mongoose from "mongoose";
import MenuItem from "../models/MenuItem.js";

const router = Router();

router.get("/", async (req, res) => {
  res.json(await MenuItem.find({ available: true }));
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const item = mongoose.isValidObjectId(id) && (await MenuItem.findById(id));
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

export default router;