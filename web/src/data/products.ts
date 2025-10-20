import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 'bintje',
    slug: 'bintje',
    name: 'Bintje',
    description:
      "Polyvalente et fondante, parfaite pour les frites, purées et gratins.",
    price: 2.99,
    category: 'Classiques',
    tags: ['polyvalente', 'frites', 'purée'],
    rating: 4.6,
    stock: 120,
  },
  {
    id: 'charlotte',
    slug: 'charlotte',
    name: 'Charlotte',
    description: 'Chair ferme, idéale pour les salades et poêlées.',
    price: 3.49,
    category: 'Chair ferme',
    tags: ['salade', 'poêlée'],
    rating: 4.7,
    stock: 85,
  },
  {
    id: 'ratte',
    slug: 'ratte',
    name: 'Ratte du Touquet',
    description: 'Délicate et noisettée, un classique de la gastronomie.',
    price: 5.9,
    category: 'Gourmet',
    tags: ['gourmet', 'noisette'],
    rating: 4.8,
    stock: 60,
  },
  {
    id: 'amandine',
    slug: 'amandine',
    name: 'Amandine',
    description: 'Fine et savoureuse, excellente vapeur et rissolée.',
    price: 3.99,
    category: 'Chair ferme',
    tags: ['vapeur', 'rissolée'],
    rating: 4.5,
    stock: 100,
  },
  {
    id: 'grenaille',
    slug: 'grenaille',
    name: 'Grenaille',
    description: 'Petites pommes de terre parfaites au four ou à la poêle.',
    price: 4.2,
    category: 'Petites',
    tags: ['four', 'poêle'],
    rating: 4.4,
    stock: 150,
  },
  {
    id: 'violette',
    slug: 'violette',
    name: 'Vitelotte (Violette)',
    description: 'Chair violette, originale et riche en antioxydants.',
    price: 6.5,
    category: 'Originales',
    tags: ['violette', 'originale'],
    rating: 4.3,
    stock: 40,
  },
]

export function listProducts(): Product[] {
  return products
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id || p.slug === id)
}
