// Mockup data for JJANG Korean Mart POS
export interface Product {
  id: string;
  name: string;
  nameKorean: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  total: number;
}

export interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'cash' | 'gcash' | 'qr';
  timestamp: Date;
  cashier: string;
}

export const PRODUCT_CATEGORIES = [
  'Meals',
  'Sides',
  'Beverages',
  'Noodles',
  'Snacks',
  'Frozen Foods',
  'Household',
  'Condiments'
];

export const MOCKUP_PRODUCTS: Product[] = [
  // 김치류
  {
    id: '1',
    name: 'Samgyup Combo',
    nameKorean: '삼계탕',
    price: 130.00,
    category: 'Meals',
    image: '',
    description: 'Samgyup with Kimchi and Rice',
    inStock: true
  },
  {
    id: '2',
    name: 'Bulgogi Combo',
    nameKorean: '불고기',
    price: 130.00,
    category: 'Meals',
    image: '',
    description: 'Bulgogi with Kimchi and Rice',
    inStock: true
  },
  {
    id: '3',
    name: 'Ramyun Combo',
    nameKorean: '라면',
    price: 130.00,
    category: 'Meals',
    image: '',
    description: 'Ramyun with Kimchi and Rice',
    inStock: true
  },
  {
    id: '4',
    name: 'Dongkasu Combo',
    nameKorean: '돈까스',
    price: 130.00,
    category: 'Meals',
    image: '',
    description: 'Dongkasu with Kimchi and Rice',
    inStock: true
  },
  {
    id: '5',
    name: 'Omurice',
    nameKorean: '오므라이스',
    price: 150.00,
    category: 'Meals',
    image: '',
    description: 'Stir-fried rice covered with egg',
    inStock: true
  },
  {
    id: '6',
    name: 'Kimbap',
    nameKorean: '떡볶이',
    price: 120.90,
    category: 'Meals',
    image: '',
    description: 'Traditional Rice Rolls',
    inStock: true
  },
  {
    id: '7',
    name: 'Kimchi',
    nameKorean: '배추김치',
    price: 50.00,
    category: 'Sides',
    image: '',
    description: 'Traditional napa cabbage kimchi',
    inStock: true
  },
  {
    id: '8',
    name: 'Nori Seaweed',
    nameKorean: '김',
    price: 20.00,
    category: 'Sides',
    image: '',
    description: 'Nori Seaweed',
    inStock: true
  },
  {
    id: '9',
    name: 'Tteokbokki',
    nameKorean: '떡볶이',
    price: 80.00,
    category: 'Sides',
    image: '',
    description: 'Simmered rice cake',
    inStock: true
  },
  // Noodles
  {
    id: '10',
    name: 'Buldak Carbonara',
    nameKorean: '신라면',
    price: 80,
    category: 'Noodles',
    image: '',
    description: 'Spicy instant ramen',
    inStock: true
  },
  {
    id: '11',
    name: 'Buldak Classic',
    nameKorean: '신라면',
    price: 80,
    category: 'Noodles',
    image: '',
    description: 'Spicy instant ramen',
    inStock: true
  },
  {
    id: '12',
    name: 'Buldak Classic 2x Spicy',
    nameKorean: '신라면',
    price: 80,
    category: 'Noodles',
    image: '',
    description: 'Spicy instant ramen',
    inStock: true
  },
  {
    id: '13',
    name: 'Buldak Cheese',
    nameKorean: '신라면',
    price: 80,
    category: 'Noodles',
    image: '',
    description: 'Spicy instant ramen',
    inStock: true
  },
  {
    id: '14',
    name: 'Jin Ramyun',
    nameKorean: '진라면',
    price: 80,
    category: 'Noodles',
    image: '',
    description: 'Mild instant ramen',
    inStock: true
  },
  {
    id: '15',
    name: 'Chapagetti',
    nameKorean: '짜파게티',
    price: 80,
    category: 'Noodles',
    image: '',
    description: 'Black bean noodles',
    inStock: true
  },

  // Beverages
  {
    id: '16',
    name: 'Coca Cola',
    nameKorean: '코카콜라',
    price: 19.90,
    category: 'Beverages',
    image: '',
    description: 'Classic cola drink',
    inStock: true
  },
  {
    id: '17',
    name: 'Soju',
    nameKorean: '소주',
    price: 80.00,
    category: 'Beverages',
    image: '',
    description: 'Distilled alcoholic beverage',
    inStock: true
  },
  {
    id: '18',
    name: 'Yakult',
    nameKorean: '야쿠르트',
    price: 40.00,
    category: 'Beverages',
    image: '',
    description: 'Probiotic Yogurt Drink',
    inStock: true
  },
  {
    id: '19',
    name: 'C2',
    nameKorean: '씨투',
    price: 40.00,
    category: 'Beverages',
    image: '',
    description: 'Flavored tea drink',
    inStock: true
  },

  // Snacks
  {
    id: '20',
    name: 'Honey Butter Chips',
    nameKorean: '허니버터칩',
    price: 49.90,
    category: 'Snacks',
    image: '',
    description: 'Sweet and salty chips',
    inStock: true
  },
  {
    id: '21',
    name: 'Choco Pie',
    nameKorean: '초코파이',
    price: 29.90,
    category: 'Snacks',
    image: '',
    description: 'Chocolate marshmallow cake',
    inStock: true
  },
  {
    id: '22',
    name: 'Nori Seaweed',
    nameKorean: '김부각',
    price: 34.90,
    category: 'Snacks',
    image: '',
    description: 'Crispy seaweed snacks',
    inStock: true
  },

  // Frozen Foods
  {
    id: '23',
    name: 'Frozen Mandu',
    nameKorean: '만두',
    price: 69.90,
    category: 'Frozen Foods',
    image: '',
    description: 'Korean dumplings',
    inStock: true
  },
  {
    id: '24',
    name: 'Frozen Tteokbokki',
    nameKorean: '떡볶이',
    price: 59.90,
    category: 'Frozen Foods',
    image: '',
    description: 'Spicy rice cakes',
    inStock: true
  },

  // Household Items
  {
    id: '25',
    name: 'Ramyun Cooking Pot',
    nameKorean: '한국 비누',
    price: 49.90,
    category: 'Household',
    image: '',
    description: 'Ramyun cooking pot',
    inStock: true
  },
  {
    id: '26',
    name: 'Large Cooking Pot',
    nameKorean: '치약',
    price: 39.90,
    category: 'Household',
    image: '',
    description: 'Large cooking pot',
    inStock: true
  },

  // Rice & Grains
  
  {
    id: '27',
    name: 'Black Rice',
    nameKorean: '흑미',
    price: 159.90,
    category: 'Rice & Grains',
    image: '',
    description: 'Nutritious black rice',
    inStock: true
  },

  // Condiments
  {
    id: '28',
    name: 'Gochujang',
    nameKorean: '고추장',
    price: 79.90,
    category: 'Condiments',
    image: '',
    description: 'Korean red pepper paste',
    inStock: true
  },
  {
    id: '29',
    name: 'Doenjang',
    nameKorean: '된장',
    price: 69.90,
    category: 'Condiments',
    image: '',
    description: 'Korean soybean paste',
    inStock: true
  }
];

export const MOCKUP_SALES: Sale[] = [
  {
    id: 'S001',
    items: [
      { product: MOCKUP_PRODUCTS[0], quantity: 2, total: 319.80 },
      { product: MOCKUP_PRODUCTS[3], quantity: 3, total: 89.70 }
    ],
    total: 409.50,
    paymentMethod: 'cash',
    timestamp: new Date('2024-01-15T10:30:00'),
    cashier: 'John Santos'
  },
  {
    id: 'S002',
    items: [
      { product: MOCKUP_PRODUCTS[6], quantity: 2, total: 39.80 },
      { product: MOCKUP_PRODUCTS[9], quantity: 1, total: 49.90 }
    ],
    total: 89.70,
    paymentMethod: 'gcash',
    timestamp: new Date('2024-01-15T11:15:00'),
    cashier: 'Maria Garcia'
  },
  {
    id: 'S003',
    items: [
      { product: MOCKUP_PRODUCTS[12], quantity: 1, total: 69.90 },
      { product: MOCKUP_PRODUCTS[18], quantity: 1, total: 79.90 }
    ],
    total: 149.80,
    paymentMethod: 'qr',
    timestamp: new Date('2024-01-15T12:45:00'),
    cashier: 'Pedro Cruz'
  }
];
