export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  pricePerKg: number; // Euros per kg
  origin: string;
  category: 'chair ferme' | 'chair fondante' | 'polyvalente';
};

export type CartLine = {
  product: Product;
  kilograms: number;
};
