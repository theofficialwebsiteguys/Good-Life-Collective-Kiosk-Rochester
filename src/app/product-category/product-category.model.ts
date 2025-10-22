export type ProductCategory =
  | 'Flower'
  | 'Pre-Roll'
  | 'Vapes'
  | 'Concentrates'
  | 'Beverage'
  | 'Tinctures'
  | 'Edibles'
  | 'Topicals'
  | 'Accessories';

  export interface CategoryWithImage {
    category: ProductCategory;
    imageUrl: string;
  }