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
  gender: 'men' | 'women';
  category: 'garments' | 'shoes' | 'sandals' | 'dresses';
  isFeatured?: boolean;
};

export type Category = {
  id: string;
  name: string;
  gender: 'men' | 'women';
  slug: string;
};
