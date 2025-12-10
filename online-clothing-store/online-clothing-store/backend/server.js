import express from "express";
import cors from "cors";
import "dotenv/config";
import { userRouter } from "./routes/userRoute.js";
import { productRouter } from "./routes/productRoute.js";
import { db } from "./config/db.js";
import { cartRouter } from "./routes/cartRoute.js";
import { orderRouter } from "./routes/orderRoute.js";

// App Config
const app = express();
const port = process.env.PORT || 8080;

// middlewares
app.use(express.json());
app.use(cors());

// api endpoints
app.use("/api/user", userRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

// Get distinct categories for products
app.get("/api/products/categories", async (req, res) => {
  try {
    const query = `SELECT DISTINCT category FROM products ORDER BY category`;
    const [result] = await db.query(query);
    const categories = result.map((row) => row.category);
    res.json({ success: true, categories });
  } catch (err) {
    res
      .status(500)
      .json({ success: false, message: "Error fetching categories" });
  }
});

app.get("/", (req, res) => {
  res.send("API is working");
});

app.listen(port, () => console.log(`Server started on PORT : ${port}`));
