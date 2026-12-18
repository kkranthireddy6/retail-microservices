
import { Router, Request, Response } from "express";

import { getCustomers, getCustomerById, addCustomer, updateCustomer, deleteCustomer } from "./data";

const router = Router();

// GET all customers
router.get("/", (req: Request, res: Response) => {
  res.json(getCustomers());
});

// GET customer by ID
router.get("/:id", (req: Request, res: Response) => {
  const customer = getCustomerById(Number(req.params.id));

  if (!customer) {
    return res.status(404).json({
      message: "Customer not found"
    });
  }

  res.json(customer);
});

// REGISTER customer
router.post("/", (req: Request, res: Response) => {
  const { name, email, phone, address } = req.body;

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof phone !== "string" || !phone.trim() ||
    typeof address !== "string" || !address.trim()
  ) {
    return res.status(400).json({
      message: "Invalid customer data"
    });
  }

  if (getCustomers().some(c => c.email === email)) {
    return res.status(409).json({
      message: "Customer email already exists"
    });
  }

  const customer = addCustomer({
    id: Math.max(0, ...getCustomers().map(c => c.id)) + 1,
    name,
    email,
    phone,
    address
  });

  res.status(201).json(customer);
});

// UPDATE customer
router.put("/:id", (req: Request, res: Response) => {
  const customer = updateCustomer(
    Number(req.params.id),
    req.body
  );

  if (!customer) {
    return res.status(404).json({
      message: "Customer not found"
    });
  }

  res.json(customer);
});

// DELETE customer
router.delete("/:id", (req: Request, res: Response) => {
  const deleted = deleteCustomer(Number(req.params.id));

  if (!deleted) {
    return res.status(404).json({
      message: "Customer not found"
    });
  }

  res.json({ message: "Customer deleted successfully" });
});

export default router;
