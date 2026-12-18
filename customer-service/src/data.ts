
export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export let customers: Customer[] = [
  {
    id: 101,
    name: "John Smith",
    email: "john@example.com",
    phone: "9876543210",
    address: "New York"
  },
  {
    id: 102,
    name: "David Wilson",
    email: "david@example.com",
    phone: "9876543211",
    address: "California"
  },
  {
    id: 103,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "9876543212",
    address: "Texas"
  }
];

export const getCustomers = () => customers;

export const getCustomerById = (id: number) =>
  customers.find(c => c.id === id);

export const addCustomer = (customer: Customer) => {
  customers.push(customer);
  return customer;
};

export const updateCustomer = (
  id: number,
  updates: Partial<Customer>
) => {
  const index = customers.findIndex(c => c.id === id);

  if (index === -1) return undefined;

  customers[index] = {
    ...customers[index],
    ...updates
  };

  return customers[index];
};

export const deleteCustomer = (id: number) => {
  const exists = getCustomerById(id);

  if (!exists) return false;

  customers = customers.filter(c => c.id !== id);

  return true;
};
