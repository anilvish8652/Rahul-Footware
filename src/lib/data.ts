import type { Product, Category } from './definitions';

export const products: Product[] = [
  {
    id: '3',
    name: 'Artisan Leather Boots',
    description: 'Handcrafted from genuine leather, these boots offer rugged durability and sophisticated style. Built to last and get better with every wear.',
    price: 20000.0,
    images: ['prod-3-img-1', 'prod-3-img-2'],
    sizes: ['8', '9', '10', '11', '12'],
    colors: ['Cognac', 'Charcoal'],
    stock: 40,
    gender: 'men',
    category: 'boots',
    isFeatured: true,
  },
  {
    id: '7',
    name: 'Retro Court Sneakers',
    description: 'Inspired by vintage court shoes, these sneakers combine classic style with modern comfort. A clean, versatile look for any casual outfit.',
    price: 8800.0,
    images: ['prod-7-img-1', 'prod-7-img-2'],
    sizes: ['8', '9', '10', '11'],
    colors: ['White', 'Navy'],
    stock: 120,
    gender: 'men',
    category: 'shoes',
    isFeatured: true,
  },
  {
    id: '9',
    name: 'Men\'s Leather Sandals',
    description: 'Comfortable and stylish leather sandals for men, perfect for summer days.',
    price: 6000.0,
    images: ['prod-9-img-1', 'prod-9-img-2'],
    sizes: ['9', '10', '11', '12'],
    colors: ['Brown', 'Black'],
    stock: 90,
    gender: 'men',
    category: 'sandals',
    isFeatured: true,
  },
  {
    id: '10',
    name: 'Classic Loafers',
    description: 'Timeless loafers crafted from premium suede, featuring a comfortable sole and elegant design for any occasion.',
    price: 9500.0,
    images: ['prod-10-img-1', 'prod-10-img-2'],
    sizes: ['8', '9', '10', '11'],
    colors: ['Brown', 'Black'],
    stock: 75,
    gender: 'men',
    category: 'shoes',
    isFeatured: true,
  },
];

export const categories: Category[] = [
  { id: '1', name: 'Shoes', gender: 'men', slug: 'shoes' },
  { id: '2', name: 'Boots', gender: 'men', slug: 'boots' },
  { id: '3', name: 'Sandals', gender: 'men', slug: 'sandals' },
];

export function findProductById(id: string) {
  return products.find(p => p.id === id);
}

export function findImage(id: string) {
  const { PlaceHolderImages } = require('@/lib/placeholder-images');
  return PlaceHolderImages.find(img => img.id === id);
}
