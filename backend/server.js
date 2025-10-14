import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import plannerRoutes from "./routes/plannerRoutes.js";

dotenv.config();
connectDB(); // <-- Connect to MongoDB

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/planner", plannerRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
