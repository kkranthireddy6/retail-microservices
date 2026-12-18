
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

export let products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    stock: 20
  },
  {
    id: 2,
    name: "Smartphone",
    category: "Electronics",
    price: 800,
    stock: 50
  },
  {
    id: 3,
    name: "T-Shirt",
    category: "Clothing",
    price: 25,
    stock: 100
  }
];

export const getProducts = () => products;

export const getProductById = (id: number) =>
  products.find(p => p.id === id);

export const addProduct = (product: Product) => {
  products.push(product);
  return product;
};

export const updateProduct = (
  id: number,
  updates: Partial<Product>
) => {
  const index = products.findIndex(p => p.id === id);

  if (index === -1) return undefined;

  products[index] = { ...products[index], ...updates };

  return products[index];
};

export const deleteProduct = (id: number) => {
  const product = getProductById(id);

  if (!product) return false;

  products = products.filter(p => p.id !== id);

  return true;
};
