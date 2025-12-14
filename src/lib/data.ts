import type { Product, Category } from './definitions';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic White Tee',
    description: 'A timeless staple for any wardrobe, this classic white tee is made from 100% premium cotton for ultimate comfort and a perfect fit.',
    price: 3600.0,
    images: ['prod-1-img-1', 'prod-1-img-2'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black'],
    stock: 150,
    gender: 'men',
    category: 'garments',
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Artisan Leather Boots',
    description: 'Handcrafted from genuine leather, these boots offer rugged durability and sophisticated style. Built to last and get better with every wear.',
    price: 20000.0,
    images: ['prod-3-img-1'],
    sizes: ['8', '9', '10', '11', '12'],
    colors: ['Cognac', 'Charcoal'],
    stock: 40,
    gender: 'men',
    category: 'shoes',
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Slim-Fit Denim Jeans',
    description: 'Our signature slim-fit jeans are crafted with a touch of stretch for all-day comfort. A versatile essential that pairs with everything.',
    price: 7199.0,
    images: ['prod-5-img-1'],
    sizes: ['30', '32', '34', '36'],
    colors: ['Vintage Wash', 'Dark Indigo'],
    stock: 200,
    gender: 'men',
    category: 'garments',
    isFeatured: true,
  },
  {
    id: '7',
    name: 'Retro Court Sneakers',
    description: 'Inspired by vintage court shoes, these sneakers combine classic style with modern comfort. A clean, versatile look for any casual outfit.',
    price: 8800.0,
    images: ['prod-7-img-1'],
    sizes: ['8', '9', '10', '11'],
    colors: ['White/Green', 'White/Navy'],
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
    images: ['prod-11-img-1'],
    sizes: ['9', '10', '11', '12'],
    colors: ['Brown', 'Black'],
    stock: 90,
    gender: 'men',
    category: 'sandals',
  },
];

export const categories: Category[] = [
  { id: '1', name: 'Garments', gender: 'men', slug: 'garments' },
  { id: '2', name: 'Shoes', gender: 'men', slug: 'shoes' },
  { id: '3', name: 'Sandals', gender: 'men', slug: 'sandals' },
];

export function findProductById(id: string) {
  return products.find(p => p.id === id);
}

export function findImage(id: string) {
  const { PlaceHolderImages } = require('@/lib/placeholder-images');
  return PlaceHolderImages.find(img => img.id === id);
}
