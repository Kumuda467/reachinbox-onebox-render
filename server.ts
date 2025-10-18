import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import emailRoutes from "./routes/emailRoutes";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/emails", emailRoutes);

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("MongoDB Error:", err));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
