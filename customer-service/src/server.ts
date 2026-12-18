
import express from "express";
import cors from "cors";
import customerRouter from "./router";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    service: "Customer Service",
    status: "UP"
  });
});

app.use("/api/customers", customerRouter);

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Customer Service running on port ${PORT}`);
});
