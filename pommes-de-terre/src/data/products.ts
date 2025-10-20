import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'agata',
    name: 'Agata',
    slug: 'agata',
    description:
      "Pomme de terre à chair ferme, parfaite pour les salades et poêlées.",
    imageUrl:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop',
    pricePerKg: 2.5,
    origin: 'Bretagne, France',
    category: 'chair ferme',
  },
  {
    id: 'bintje',
    name: 'Bintje',
    slug: 'bintje',
    description:
      "Polyvalente, idéale pour frites, purée et gratins — un grand classique.",
    imageUrl:
      'https://images.unsplash.com/photo-1508747703725-719777637510?q=80&w=1200&auto=format&fit=crop',
    pricePerKg: 2.2,
    origin: 'Hauts-de-France, France',
    category: 'polyvalente',
  },
  {
    id: 'charlotte',
    name: 'Charlotte',
    slug: 'charlotte',
    description:
      "Chair ferme et goût délicat — excellente en robe des champs.",
    imageUrl:
      'https://images.unsplash.com/photo-1590165482129-6616d9dca1f7?q=80&w=1200&auto=format&fit=crop',
    pricePerKg: 3.1,
    origin: 'Normandie, France',
    category: 'chair ferme',
  },
  {
    id: 'delicatesse',
    name: 'Délicatesse',
    slug: 'delicatesse',
    description:
      "Fine et savoureuse — parfaite en vapeur ou rôtie avec la peau.",
    imageUrl:
      'https://images.unsplash.com/photo-1500067019041-6f7a1a7a9f00?q=80&w=1200&auto=format&fit=crop',
    pricePerKg: 4.2,
    origin: 'Provence, France',
    category: 'chair fondante',
  },
];
