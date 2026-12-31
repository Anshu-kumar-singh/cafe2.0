import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import MenuItem from "./models/MenuItem.js";

import dns from "node:dns";
if (process.env.NODE_ENV !== "production") {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

await connectDB();
await MenuItem.deleteMany();
await MenuItem.insertMany([
  { name: "Latte", price: 180, category: "Coffee", image: "latte" },
  { name: "Mocha", price: 220, category: "Coffee", image: "mocha" },
  { name: "Matcha", price: 240, category: "Tea", image: "matcha" },
  { name: "Lemon Tea", price: 150, category: "Tea", image: "tea" },
]);
console.log("Menu added");
await mongoose.disconnect();