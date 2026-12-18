
import express from "express";
import cors from "cors";
import productRouter from "./routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    service: "Product Service",
    status: "UP"
  });
});

app.use("/api/products", productRouter);

const PORT = process.env.PORT || 3001;

app.listen(3001, '0.0.0.0', () => {
  console.log(`Product Service running on port ${PORT}`);
});
