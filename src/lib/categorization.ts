import { ProductCategory } from '../types';

const categoryKeywords: Record<ProductCategory, string[]> = {
  'Groceries & Food': [
    'milk', 'bread', 'rice', 'egg', 'eggs', 'sugar', 'salt', 'oil', 'butter',
    'cheese', 'yogurt', 'curd', 'meat', 'chicken', 'fish', 'vegetable', 'fruit',
    'apple', 'banana', 'orange', 'tomato', 'onion', 'potato', 'coffee', 'tea',
    'juice', 'water', 'snack', 'chips', 'chocolate', 'candy', 'cereal', 'pasta',
    'noodle', 'spice', 'masala', 'flour', 'dal', 'lentil', 'paneer', 'tofu',
    'soap', 'detergent', 'tissue', 'paper towel', 'cleaning', 'bleach',
    'garlic', 'ginger', 'pepper', 'cumin', 'coriander', 'turmeric',
    'biscuit', 'cookie', 'cake', 'ice cream', 'honey', 'jam', 'sauce',
  ],
  'Clothing & Fashion': [
    'shirt', 't-shirt', 'tshirt', 'jeans', 'pant', 'pants', 'trouser', 'shorts',
    'jacket', 'coat', 'sweater', 'hoodie', 'dress', 'skirt', 'suit', 'blazer',
    'shoe', 'shoes', 'sneaker', 'sneakers', 'sandal', 'boot', 'boots',
    'sock', 'socks', 'underwear', 'bra', 'hat', 'cap', 'scarf', 'glove',
    'watch', 'ring', 'necklace', 'earring', 'bracelet', 'bag', 'purse',
    'wallet', 'belt', 'tie', 'cotton', 'denim', 'leather', 'silk', 'wool',
    'running shoe', 'running shoes', 'formal shoe', 'casual shoe',
    'swimsuit', 'bikini', 'saree', 'kurta', 'salwar', 'lehenga',
  ],
  'Electronics': [
    'phone', 'smartphone', 'laptop', 'tablet', 'ipad', 'computer', 'pc',
    'headphone', 'headphones', 'earphone', 'earphones', 'earbuds', 'airpods',
    'charger', 'cable', 'adapter', 'power bank', 'battery',
    'camera', 'speaker', 'speaker', 'tv', 'television', 'monitor',
    'keyboard', 'mouse', 'hard drive', 'ssd', 'usb', 'flash drive',
    'router', 'modem', 'smartwatch', 'fitness tracker', 'kindle',
    'monitor', 'webcam', 'microphone', 'projector', 'console',
    'samsung', 'apple', 'iphone', 'galaxy', 'pixel', 'oneplus',
    'macbook', 'thinkpad', 'dell', 'hp', 'lenovo', 'asus',
    'ram', 'storage', 'bluetooth', 'wifi', '5g', '4g',
  ],
  'Home & Kitchen': [
    'furniture', 'table', 'chair', 'sofa', 'bed', 'mattress', 'pillow',
    'blanket', 'sheet', 'curtain', 'rug', 'carpet', 'lamp', 'light',
    'fan', 'ac', 'air conditioner', 'heater', 'cooler',
    'kitchen', 'cookware', 'pan', 'pot', 'knife', 'spoon', 'fork',
    'plate', 'bowl', 'cup', 'mug', 'glass', 'bottle',
    'vacuum', 'cleaner', 'mop', 'broom', 'dustbin',
    'mixer', 'grinder', 'blender', 'toaster', 'microwave', 'oven',
    'fridge', 'refrigerator', 'dishwasher', 'washing machine',
    'towel', 'pillow', 'cushion', 'decor', 'vase', 'candle',
    'storage', 'organizer', 'shelf', 'rack', 'hanger',
  ],
  'Beauty & Personal Care': [
    'makeup', 'cosmetic', 'lipstick', 'foundation', 'mascara', 'eyeliner',
    'skincare', 'moisturizer', 'cream', 'serum', 'sunscreen', 'lotion',
    'shampoo', 'conditioner', 'soap', 'body wash', 'deodorant', 'perfume',
    'fragrance', 'cologne', 'face wash', 'cleanser', 'toner', 'scrub',
    'mask', 'face mask', 'nail', 'nail polish', 'lip balm', 'lip gloss',
    'razor', 'shaving', 'trimmer', 'hair dryer', 'straightener',
    'vitamin c', 'hyaluronic', 'retinol', 'niacinamide', 'salicylic',
    'charcoal', 'aloe vera', 'turmeric', 'neem',
  ],
  'Health & Wellness': [
    'medicine', 'drug', 'vitamin', 'supplement', 'protein', 'powder',
    'bandage', 'first aid', 'thermometer', 'bp monitor', 'blood pressure',
    'weight', 'scale', 'exercise', 'yoga', 'meditation',
    'fish oil', 'omega', 'probiotic', 'calcium', 'iron', 'zinc',
    'pain relief', 'tablet', 'capsule', 'syrup', 'drops',
    'inhaler', 'allergy', 'cough', 'cold', 'fever',
  ],
  'Books & Stationery': [
    'book', 'notebook', 'pen', 'pencil', 'marker', 'highlighter',
    'paper', 'journal', 'diary', 'planner', 'calendar',
    'folder', 'binder', 'stapler', 'scissors', 'tape', 'glue',
    'textbook', 'novel', 'magazine', 'comic', 'dictionary',
    'stationery', 'office supply', 'school supply',
    'kindle', 'ebook', 'audiobook',
  ],
  'Sports & Outdoors': [
    'sport', 'fitness', 'gym', 'workout', 'exercise', 'running',
    'cricket', 'football', 'soccer', 'basketball', 'tennis', 'badminton',
    'golf', 'swimming', 'cycling', 'bike', 'bicycle',
    'dumbbell', 'barbell', 'resistance band', 'yoga mat',
    'camping', 'hiking', 'tent', 'backpack', 'sleeping bag',
    'jersey', 'shorts', 'cleats', 'gloves', 'helmet',
    'water bottle', 'protein bar', 'resistance band',
    'racket', 'bat', 'ball', 'net',
  ],
  'Baby & Kids': [
    'baby', 'infant', 'toddler', 'child', 'kid', 'newborn',
    'diaper', 'nappy', 'formula', 'baby food', 'pacifier',
    'stroller', 'car seat', 'crib', 'bassinet', 'playpen',
    'onesie', 'bodysuit', 'baby clothes', 'baby shoes',
    'toy', 'lego', 'puzzle', 'board game', 'doll', 'action figure',
    'school bag', 'lunch box', 'water bottle kid',
  ],
  'Pet Supplies': [
    'dog', 'cat', 'pet', 'puppy', 'kitten', 'fish', 'bird',
    'pet food', 'dog food', 'cat food', 'treats', 'chew',
    'leash', 'collar', 'harness', 'pet bed', 'crate',
    'litter', 'litter box', 'grooming', 'pet shampoo',
    'aquarium', 'fish tank', 'bird cage',
    'pet toy', 'dog toy', 'cat toy', 'scratching post',
  ],
  'Automotive': [
    'car', 'vehicle', 'auto', 'motorcycle', 'bike',
    'car vacuum', 'car mount', 'car charger', 'car cover',
    'oil', 'engine', 'tyre', 'tire', 'brake',
    'seat cover', 'floor mat', 'car perfume',
    'gps', 'dash cam', 'parking sensor',
  ],
  'Gifts': [
    'gift', 'present', 'birthday', 'anniversary', 'wedding',
    'christmas', 'diwali', 'valentine', 'mothers day', 'fathers day',
    'photo frame', 'personalized', 'customized',
    'gift card', 'voucher', 'hamper', 'basket',
  ],
  'Other': [],
};

const categoryPriority: ProductCategory[] = [
  'Groceries & Food',
  'Electronics',
  'Clothing & Fashion',
  'Home & Kitchen',
  'Beauty & Personal Care',
  'Health & Wellness',
  'Books & Stationery',
  'Sports & Outdoors',
  'Baby & Kids',
  'Pet Supplies',
  'Automotive',
  'Gifts',
];

export function categorizeItem(itemName: string): ProductCategory {
  const normalized = itemName.toLowerCase().trim();
  let bestMatch: ProductCategory = 'Other';
  let bestScore = 0;

  for (const category of categoryPriority) {
    const keywords = categoryKeywords[category];
    let score = 0;
    for (const keyword of keywords) {
      if (normalized.includes(keyword)) {
        // Longer keyword matches are more specific
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = category;
    }
  }

  return bestMatch;
}

export function getCategoryKeywords(category: ProductCategory): string[] {
  return categoryKeywords[category] || [];
}

export function getAllCategories(): ProductCategory[] {
  return [...categoryPriority, 'Other'];
}

export function searchProducts(
  products: { name: string; brand: string; category: string; tags?: string[]; material?: string[]; specifications?: Record<string, string> }[],
  query: string
): typeof products {
  const words = query.toLowerCase().split(/\s+/).filter(w => w.length > 1);
  return products.filter(product => {
    const searchable = [
      product.name,
      product.brand,
      product.category,
      ...(product.tags || []),
      ...(product.material || []),
      ...Object.values(product.specifications || {}),
    ].join(' ').toLowerCase();
    return words.some(word => searchable.includes(word));
  });
}

export function getCategoryIcon(category: ProductCategory): string {
  const icons: Record<ProductCategory, string> = {
    'Groceries & Food': '🛒',
    'Clothing & Fashion': '👕',
    'Electronics': '📱',
    'Home & Kitchen': '🏠',
    'Beauty & Personal Care': '💄',
    'Health & Wellness': '💊',
    'Books & Stationery': '📚',
    'Sports & Outdoors': '⚽',
    'Baby & Kids': '👶',
    'Pet Supplies': '🐾',
    'Automotive': '🚗',
    'Gifts': '🎁',
    'Other': '📦',
  };
  return icons[category];
}
