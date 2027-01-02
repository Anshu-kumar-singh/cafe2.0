import express from "express";
import cors from "cors";
import "dotenv/config";
import dns from "node:dns";
import connectDB from "./config/db.js";
import menuRoutes from "./routes/menu.js";
import orderRoutes from "./routes/orders.js";
import bookingRoutes from "./routes/bookings.js";

// import dns from "node:dns";
// if (process.env.NODE_ENV !== "production") {
//   dns.setServers(["8.8.8.8", "1.1.1.1"]);
// }

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;

await connectDB();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
