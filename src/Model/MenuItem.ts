export type MenuItem = {
  id: number;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  options?: { [key: string]: number };
};
