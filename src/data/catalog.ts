export const CATEGORIES = ['street-burgers', 'chop-life', 'sides-extras', 'drinks', 'faaji-boxes'] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  'street-burgers': 'Street Burgers',
  'chop-life': 'Chop Life',
  'sides-extras': 'Sides & Extras',
  drinks: 'Drinks',
  'faaji-boxes': 'Faaji Boxes',
};

export const DIETARY_TAGS = ['spicy', 'suya', 'chicken', 'vegetarian', 'no-added-sugar', 'for-sharing'] as const;
export type DietaryTag = (typeof DIETARY_TAGS)[number];

export type ArtKind = 'burger' | 'combo' | 'zobo' | 'sausage' | 'cheese' | 'fries' | 'wings' | 'sauce' | 'box';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  priceNaira: number;
  dietary: DietaryTag[];
  soldOut: boolean;
  accent: string;
  art: ArtKind;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mainland',
    name: 'Mainland',
    description:
      'Suya wey dey burst brain. Smoky ram suya tucked into soft, toasted Agege bread with crisp lettuce, fresh tomatoes and a generous run of Banko special sauce.',
    category: 'street-burgers',
    priceNaira: 5000,
    dietary: ['spicy', 'suya'],
    soldOut: false,
    accent: '#c73a28',
    art: 'burger',
    badge: 'Best seller',
  },
  {
    id: 'island',
    name: 'Island',
    description:
      'Perfectly spiced, properly stacked. Shredded, perfectly spiced chicken on toasted Agege bread, layered with lettuce, tomatoes and Banko special sauce.',
    category: 'street-burgers',
    priceNaira: 5500,
    dietary: ['spicy', 'chicken'],
    soldOut: false,
    accent: '#f06800',
    art: 'burger',
  },
  {
    id: 'linkbridge',
    name: 'Linkbridge',
    description:
      'Mainland meets Island. The best of both sides in one bun: ram suya and shredded chicken together with lettuce, tomatoes and Banko special sauce.',
    category: 'street-burgers',
    priceNaira: 6000,
    dietary: ['spicy', 'suya', 'chicken'],
    soldOut: false,
    accent: '#a52d1f',
    art: 'burger',
    badge: 'Loaded',
  },
  {
    id: 'chop-life-combo',
    name: 'Chop Life Combo',
    description: 'The full plate. A Street Burger with fries, four chicken wings and a drink.',
    category: 'chop-life',
    priceNaira: 15000,
    dietary: ['spicy', 'chicken'],
    soldOut: false,
    accent: '#d9531e',
    art: 'combo',
    badge: 'New',
  },
  {
    id: 'chop-life-mini',
    name: 'Chop Life Mini',
    description: 'Wings, fries and a drink. No burger required.',
    category: 'chop-life',
    priceNaira: 9500,
    dietary: ['spicy', 'chicken'],
    soldOut: false,
    accent: '#e0702a',
    art: 'combo',
    badge: 'New',
  },
  {
    id: 'zobo',
    name: 'Zobo',
    description:
      'Zero added sugar. All the flavour. Freshly made zobo, served chilled, with hibiscus, ginger, pineapple and cloves.',
    category: 'drinks',
    priceNaira: 1500,
    dietary: ['vegetarian', 'no-added-sugar'],
    soldOut: false,
    accent: '#8e1f3a',
    art: 'zobo',
    badge: 'Fresh daily',
  },
  {
    id: 'sausage',
    name: 'Sausage',
    description: 'Add to any Street Burger. A juicy sausage added to your Street Burger.',
    category: 'sides-extras',
    priceNaira: 1000,
    dietary: [],
    soldOut: false,
    accent: '#b5562b',
    art: 'sausage',
  },
  {
    id: 'cheese',
    name: 'Cheese',
    description: 'Melted over the filling. A slice of cheese melted over your filling.',
    category: 'sides-extras',
    priceNaira: 1000,
    dietary: ['vegetarian'],
    soldOut: false,
    accent: '#e0a21b',
    art: 'cheese',
  },
  {
    id: 'fries',
    name: 'Fries',
    description: 'Golden, peppery, and made for sauce. A portion of fries.',
    category: 'sides-extras',
    priceNaira: 3500,
    dietary: [],
    soldOut: false,
    accent: '#d98b1f',
    art: 'fries',
    badge: 'New',
  },
  {
    id: 'wings-4',
    name: 'Chicken Wings (4 pcs)',
    description: 'Crispy wings with a proper kick. Four pieces of chicken wings.',
    category: 'sides-extras',
    priceNaira: 6000,
    dietary: ['spicy', 'chicken'],
    soldOut: false,
    accent: '#c2541f',
    art: 'wings',
    badge: 'New',
  },
  {
    id: 'wings-8',
    name: 'Chicken Wings (8 pcs)',
    description: 'Double the wings. Eight pieces of chicken wings.',
    category: 'sides-extras',
    priceNaira: 11000,
    dietary: ['spicy', 'chicken', 'for-sharing'],
    soldOut: false,
    accent: '#b04418',
    art: 'wings',
    badge: 'New',
  },
  {
    id: 'sauce',
    name: 'Banko Special Sauce',
    description: 'The sauce, on its own. Banko special sauce.',
    category: 'sides-extras',
    priceNaira: 5000,
    dietary: [],
    soldOut: false,
    accent: '#9e2b22',
    art: 'sauce',
    badge: 'New',
  },
  {
    id: 'faaji-10',
    name: 'Faaji Box of 10',
    description: 'Packed for the group. A Faaji Box of 10.',
    category: 'faaji-boxes',
    priceNaira: 25000,
    dietary: ['for-sharing'],
    soldOut: false,
    accent: '#7a2a1c',
    art: 'box',
    badge: 'New',
  },
  {
    id: 'faaji-20',
    name: 'Faaji Box of 20',
    description: 'Packed for the bigger group. A Faaji Box of 20.',
    category: 'faaji-boxes',
    priceNaira: 45000,
    dietary: ['for-sharing'],
    soldOut: false,
    accent: '#5e2016',
    art: 'box',
    badge: 'New',
  },
  {
    id: 'mainland-sausage',
    name: 'Mainland with Sausage',
    description: 'The best-selling Mainland Street Burger with a juicy sausage added to the filling.',
    category: 'street-burgers',
    priceNaira: 6000,
    dietary: ['spicy', 'suya'],
    soldOut: false,
    accent: '#bf3b22',
    art: 'burger',
  },
  {
    id: 'island-cheese',
    name: 'Island with Cheese',
    description: 'The Island Street Burger with a slice of cheese melted over the spiced chicken.',
    category: 'street-burgers',
    priceNaira: 6500,
    dietary: ['spicy', 'chicken'],
    soldOut: false,
    accent: '#e8871e',
    art: 'burger',
  },
];

export const PRODUCT_BY_ID: ReadonlyMap<string, Product> = new Map(
  PRODUCTS.map((product) => [product.id, product]),
);

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

export function isDietaryTag(value: string): value is DietaryTag {
  return (DIETARY_TAGS as readonly string[]).includes(value);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
