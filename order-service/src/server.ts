
import express from "express";
import cors from "cors";
import orderRouter from "./router";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    service: "Order Service",
    status: "UP"
  });
});

app.use("/api/orders", orderRouter);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});
