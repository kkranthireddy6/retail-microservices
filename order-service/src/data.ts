
export interface Order {
  id: number;
  customerId: number;
  productId: number;
  quantity: number;
  totalAmount: number;
  status: "CREATED" | "PROCESSING" | "SHIPPED" | "DELIVERED";
}

export let orders: Order[] = [
  {
    id: 1,
    customerId: 101,
    productId: 1,
    quantity: 2,
    totalAmount: 2400,
    status: "CREATED"
  },
  {
    id: 2,
    customerId: 102,
    productId: 2,
    quantity: 1,
    totalAmount: 800,
    status: "SHIPPED"
  }
];

export const getOrders = () => orders;

export const getOrderById = (id: number) =>
  orders.find(o => o.id === id);

export const addOrder = (order: Order) => {
  orders.push(order);
  return order;
};

export const updateOrder = (
  id: number,
  updates: Partial<Order>
) => {
  const index = orders.findIndex(o => o.id === id);

  if (index === -1) return undefined;

  orders[index] = { ...orders[index], ...updates };

  return orders[index];
};

export const deleteOrder = (id: number) => {
  const exists = getOrderById(id);

  if (!exists) return false;

  orders = orders.filter(o => o.id !== id);

  return true;
};
