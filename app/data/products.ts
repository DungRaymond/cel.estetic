export const PRODUCT_CATEGORIES = ["Perfect", "Peel", "Ampoule"] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type Ingredient = {
  name: string;
  detail: string;
};

export type ProductData = {
  slug: string;
  "img-link": string;
  "product-name": string;
  category: ProductCategory;
  subtitle?: string;
  volume?: string;
  description?: string;
  result?: string;
  usage: string[];
  ingredients: Ingredient[];
  application: string[];
};

export const getProductCategoryLabel = (product: ProductData) => product.category;
