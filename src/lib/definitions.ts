export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  gender: 'men';
  category: 'shoes' | 'boots' | 'sandals';
  isFeatured?: boolean;
};

export type Category = {
  id: string;
  name: string;
  gender: 'men';
  slug: string;
};
