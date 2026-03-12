import express from "express";
import mongoose from "mongoose";
import productRoutes from "./routes/productRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/products", productRoutes);
const MONGO_URI = "mongodb://localhost:27017/products_data";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(5001, () => {
      console.log("Server running on http://localhost:5001");
    });

  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
  });
