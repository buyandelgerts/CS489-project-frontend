export type OrderItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
    imageUrl: string;
    options?: { name: string; price: number }[];
  };