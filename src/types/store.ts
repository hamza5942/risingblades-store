export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  count?: number;
};

export type ProductSpecs = {
  steelType: string;
  hardness: string;
  overallLength: string;
  bladeLength: string;
  handleMaterial: string;
  sheathMaterial: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  category: string;
  price: number;
  originalPrice: number;
  stock: number;
  images: string[];
  description: string;
  specs: ProductSpecs;
  onSale: boolean;
  featured: boolean;
  bestSeller: boolean;
};

export type BannerConfig = {
  headline: string;
  subtext: string;
  imageUrl: string;
  ctaText: string;
  targetUrl: string;
  active: boolean;
};

export type CartItem = { productId: string; quantity: number; personalization?: string };
