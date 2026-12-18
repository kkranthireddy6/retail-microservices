
import { Router, Request, Response } from "express";

import {
  getOrders,
  getOrderById,
  addOrder,
  updateOrder,
  deleteOrder
} from "./data";

const router = Router();

const statuses = [
  "CREATED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED"
];

// GET all orders
router.get("/", (req: Request, res: Response) => {
  res.json(getOrders());
});

// GET order by ID
router.get("/:id", (req: Request, res: Response) => {
  const order = getOrderById(Number(req.params.id));

  if (!order) {
    return res.status(404).json({
      message: "Order not found"
    });
  }

  res.json(order);
});

// CREATE order
router.post("/", (req: Request, res: Response) => {
  const { customerId, productId, quantity, totalAmount } = req.body;

  if (
    !Number.isInteger(customerId) || customerId <= 0 ||
    !Number.isInteger(productId) || productId <= 0 ||
    !Number.isInteger(quantity) || quantity <= 0 ||
    typeof totalAmount !== "number" ||
    !Number.isFinite(totalAmount) ||
    totalAmount < 0
  ) {
    return res.status(400).json({
      message: "Invalid order data"
    });
  }

  const order = addOrder({
    id: Math.max(0, ...getOrders().map(o => o.id)) + 1,
    customerId,
    productId,
    quantity,
    totalAmount,
    status: "CREATED"
  });

  res.status(201).json(order);
});

// UPDATE order status
router.patch("/:id/status", (req: Request, res: Response) => {
  const { status } = req.body;

  if (!statuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid order status"
    });
  }

  const order = updateOrder(
    Number(req.params.id),
    { status }
  );

  if (!order) {
    return res.status(404).json({
      message: "Order not found"
    });
  }

  res.json(order);
});

// DELETE order
router.delete("/:id", (req: Request, res: Response) => {
  const deleted = deleteOrder(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({
      message: "Order not found"
    });
  }

  res.json({ message: "Order deleted successfully" });
});

export default router;
