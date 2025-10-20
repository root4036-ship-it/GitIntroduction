export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // in EUR
  image?: string;
  category?: string;
  tags?: string[];
  rating?: number; // 0..5
  stock?: number;
};

export type CartItem = {
  productId: string;
  quantity: number;
};
