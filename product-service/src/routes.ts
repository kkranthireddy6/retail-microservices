
import { Router, Request, Response } from "express";

import {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct
} from "./data";

const router = Router();

// GET all products
router.get("/", (req: Request, res: Response) => {
  res.json(getProducts());
});

// GET product by ID
router.get("/:id", (req: Request, res: Response) => {
  const product = getProductById(Number(req.params.id));

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

// CREATE product
router.post("/", (req: Request, res: Response) => {
  const { name, category, price, stock } = req.body;

  if (
    typeof name !== "string" || !name.trim() ||
    typeof category !== "string" || !category.trim() ||
    typeof price !== "number" || !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) || stock < 0
  ) {
    return res.status(400).json({
      message: "Invalid product data"
    });
  }

  const product = addProduct({
    id: Math.max(0, ...getProducts().map(p => p.id)) + 1,
    name,
    category,
    price,
    stock
  });

  res.status(201).json(product);
});

// UPDATE product
router.put("/:id", (req: Request, res: Response) => {
  const product = updateProduct(
    Number(req.params.id),
    req.body
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

// DELETE product
router.delete("/:id", (req: Request, res: Response) => {
  const deleted = deleteProduct(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json({ message: "Product deleted successfully" });
});

export default router;
