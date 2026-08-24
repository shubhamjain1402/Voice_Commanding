import { CommandIntent, ParsedCommand } from '../types';

// ============================================================
// Number word mapping
// ============================================================
const numberWords: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
  thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70,
  eighty: 80, ninety: 90, hundred: 100, thousand: 1000,
  'a': 1, 'an': 1, 'dozen': 12,
  'half': 0.5, 'quarter': 0.25,
  // Hindi
  'ek': 1, 'do': 2, 'teen': 3, 'chaar': 4, 'paanch': 5,
  'chhe': 6, 'saat': 7, 'aath': 8, 'nau': 9, 'das': 10,
  // Spanish
  'uno': 1, 'dos': 2, 'tres': 3, 'cuatro': 4, 'cinco': 5,
  'seis': 6, 'siete': 7, 'ocho': 8, 'nueve': 9, 'diez': 10,
  'veinte': 20, 'treinta': 30, 'cincuenta': 50,
};

const colorWords = [
  'black', 'white', 'red', 'blue', 'green', 'yellow', 'orange', 'purple',
  'pink', 'grey', 'gray', 'brown', 'navy', 'beige', 'golden', 'silver',
  'maroon', 'teal', 'olive', 'coral', 'lavender', 'ivory', 'cyan', 'magenta',
  'dark blue', 'light blue', 'dark green', 'light green', 'dark grey', 'light grey',
];

const sizeWords = [
  'xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl', 'xxxl',
  'extra small', 'small', 'medium', 'large', 'extra large',
  'size 6', 'size 7', 'size 8', 'size 9', 'size 10', 'size 11', 'size 12',
  'free size', 'one size',
  'petite', 'regular', 'tall', 'plus size',
];

const materialWords = [
  'cotton', 'polyester', 'silk', 'wool', 'leather', 'denim', 'nylon',
  'linen', 'satin', 'velvet', 'cashmere', 'bamboo', 'organic',
  'rubber', 'plastic', 'metal', 'glass', 'ceramic', 'stainless steel',
  'aluminium', 'titanium', 'carbon', 'wood', 'canvas', 'mesh',
  'terry', 'fleece', 'neoprene', 'tpe', 'latex',
];

const attributeWords = [
  'organic', 'vegan', 'eco-friendly', 'waterproof', 'wireless',
  'refurbished', 'premium', 'budget', 'cruelty-free', 'gluten-free',
  'dairy-free', 'nut-free', 'halal', 'kosher', 'natural',
  'recycled', 'biodegradable', 'sustainable', 'fair trade',
  'antibacterial', 'hypoallergenic', 'non-toxic', 'bpa-free',
];

const unitMap: Record<string, string> = {
  kg: 'kg', kilo: 'kg', kilogram: 'kg', kilograms: 'kg',
  g: 'g', gm: 'g', gram: 'g', grams: 'g',
  l: 'L', litre: 'L', liter: 'L', litres: 'L', liters: 'L',
  ml: 'ml', millilitre: 'ml', milliliter: 'ml',
  piece: 'piece', pieces: 'piece', pc: 'piece', pcs: 'piece',
  pair: 'pair', pairs: 'pair',
  pack: 'pack', packs: 'pack', packet: 'pack', packets: 'pack',
  box: 'box', boxes: 'box',
  bottle: 'bottle', bottles: 'bottle',
  botella: 'bottle', botellas: 'bottle',
  bag: 'bag', bags: 'bag',
  paquete: 'pack', paquetes: 'pack',
  dozen: 'dozen',
  set: 'set', sets: 'set',
};

// ============================================================
// Hindi/Spanish command aliases
// ============================================================
const intentAliases: Record<string, CommandIntent> = {
  // English
  'add': 'add_item', 'put': 'add_item', 'include': 'add_item', 'need': 'add_item',
  'want': 'add_item', 'buy': 'add_item', 'get': 'add_item', 'purchase': 'add_item',
  'remove': 'remove_item', 'delete': 'remove_item', 'take off': 'remove_item',
  'drop': 'remove_item', 'eliminate': 'remove_item',
  'update': 'update_item', 'change': 'update_item', 'modify': 'update_item',
  'set': 'update_item', 'make': 'update_item', 'adjust': 'update_item',
  'find': 'search_products', 'search': 'search_products', 'show': 'search_products',
  'look for': 'search_products', 'browse': 'search_products',
  'compare': 'compare_products', 'versus': 'compare_products', 'vs': 'compare_products',
  'alternative': 'ask_substitutes', 'substitute': 'ask_substitutes',
  'similar': 'ask_substitutes', 'instead': 'ask_substitutes',
  'suggest': 'ask_recommendations', 'recommend': 'ask_recommendations',
  'what else': 'ask_recommendations',
  'list': 'read_list', 'shopping list': 'read_list', 'my list': 'read_list',
  'what do i have': 'read_list', 'what\'s on': 'read_list',
  'purchased': 'mark_purchased', 'bought': 'mark_purchased', 'done': 'mark_purchased',
  'restore': 'restore_item', 'undo purchase': 'restore_item',
  'clear': 'clear_purchased', 'clear completed': 'clear_purchased',
  'undo': 'undo',
  'help': 'help',
  // Hindi
  'jodo': 'add_item', 'daalo': 'add_item', 'rakhna': 'add_item',
  'hatado': 'remove_item', 'nikaalo': 'remove_item',
  'badlo': 'update_item', 'dusra': 'update_item',
  'khojo': 'search_products', 'dhundho': 'search_products', 'dikhao': 'search_products',
  // Spanish
  'añadir': 'add_item', 'agregar': 'add_item', 'poner': 'add_item',
  'quitar': 'remove_item', 'borrar': 'remove_item', 'eliminar': 'remove_item',
  'cambiar': 'update_item', 'modificar': 'update_item',
  'buscar': 'search_products', 'encontrar': 'search_products', 'mostrar': 'search_products',
  'comparar': 'compare_products',
  'alternativa': 'ask_substitutes', 'sustituto': 'ask_substitutes',
  'sugerir': 'ask_recommendations', 'recomendar': 'ask_recommendations',
  'lista': 'read_list', 'mi lista': 'read_list',
  'comprado': 'mark_purchased', 'compré': 'mark_purchased',
  'ayuda': 'help',
};

// ============================================================
// Helper functions
// ============================================================
function containsTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'i').test(text);
}

function parseSpokenNumber(text: string): number | undefined {
  const cleaned = text.trim().toLowerCase();

  // Try direct number
  const directNum = parseInt(cleaned, 10);
  if (!isNaN(directNum)) return directNum;

  // Try number words
  if (numberWords[cleaned] !== undefined) return numberWords[cleaned];

  // Try compound numbers like "twenty five" or "twenty-five"
  const parts = cleaned.split(/[\s-]+/);
  let total = 0;
  let current = 0;
  for (const part of parts) {
    const val = numberWords[part];
    if (val !== undefined) {
      if (val === 100 || val === 1000) {
        current = current === 0 ? val : current * val;
      } else {
        current += val;
      }
    }
  }
  total = current || total;
  if (total > 0) return total;

  return undefined;
}

function extractPrice(text: string): { min?: number; max?: number; currency?: string } {
  const result: { min?: number; max?: number; currency?: string } = {};
  const lower = text.toLowerCase();

  // Currency detection (check USD before INR to avoid 'usd' matching 'rupee' pattern)
  if (lower.includes('dollar') || text.includes('$') || lower.includes('usd')) {
    result.currency = 'USD';
  } else if (lower.includes('euro') || text.includes('€') || lower.includes('eur')) {
    result.currency = 'EUR';
  } else if (lower.includes('rupee') || lower.includes('rupaye') || text.includes('₹') || lower.includes('rs')) {
    result.currency = 'INR';
  }

  // Price patterns
  const currencyPrefix = '(?:₹|\\$|€|rs\\.?\\s*|inr\\s*|usd\\s*|eur\\s*)?';
  const underPattern = new RegExp(`(?:under|below|less than|cheaper than|within|max|upto|up to|se kam|menos de)\\s*${currencyPrefix}(\\d[\\d,]*)`, 'i');
  const overPattern = new RegExp(`(?:over|above|more than|at least|min|minimum|se zyada|más de)\\s*${currencyPrefix}(\\d[\\d,]*)`, 'i');
  const rangePattern = new RegExp(`(?:between|entre)?\\s*${currencyPrefix}(\\d[\\d,]*)\\s*(?:to|-|–|and|y)\\s*${currencyPrefix}(\\d[\\d,]*)`, 'i');
  const budgetPattern = new RegExp(`(?:budget|set budget|budget for)\\s*${currencyPrefix}(\\d[\\d,]*)`, 'i');

  let match;

  match = text.match(rangePattern);
  if (match) {
    result.min = parseInt(match[1].replace(/,/g, ''), 10);
    result.max = parseInt(match[2].replace(/,/g, ''), 10);
    return result;
  }

  match = text.match(underPattern);
  if (match) {
    result.max = parseInt(match[1].replace(/,/g, ''), 10);
  }

  match = text.match(overPattern);
  if (match) {
    result.min = parseInt(match[1].replace(/,/g, ''), 10);
  }

  match = text.match(budgetPattern);
  if (match) {
    result.max = parseInt(match[1].replace(/,/g, ''), 10);
  }

  return result;
}

function extractColor(text: string): string | undefined {
  const lower = text.toLowerCase();
  // Check multi-word colors first (they are more specific)
  const multiWordColors = colorWords.filter(c => c.includes(' '));
  for (const color of multiWordColors) {
    if (containsTerm(lower, color)) {
      return color.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  // Then check single-word colors
  const singleWordColors = colorWords.filter(c => !c.includes(' '));
  for (const color of singleWordColors) {
    if (containsTerm(lower, color)) {
      return color.charAt(0).toUpperCase() + color.slice(1);
    }
  }
  return undefined;
}

function extractSize(text: string): string | undefined {
  const lower = text.toLowerCase();
  // Check for 'size X' pattern first (most specific)
  const sizeMatch = lower.match(/size\s*(\d+)/);
  if (sizeMatch) return sizeMatch[1];
  // Check multi-word sizes first (more specific)
  const multiWordSizes = sizeWords.filter(s => s.includes(' '));
  for (const size of multiWordSizes) {
    if (containsTerm(lower, size)) {
      return size.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  // Check for explicit size words like 'medium', 'large', 'small' (before single-letter sizes)
  const explicitSizes = ['medium', 'large', 'small', 'extra small', 'extra large', 'free size', 'one size', 'petite', 'regular', 'tall', 'plus size'];
  for (const size of explicitSizes) {
    if (containsTerm(lower, size)) {
      return size.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  // Then check single-letter sizes
  const singleLetterSizes = ['xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl', 'xxxl'];
  for (const size of singleLetterSizes) {
    // A bare size must be a complete token. Substring matching caused words such
    // as "bananas" and "Samsung" to be interpreted as size S.
    if (new RegExp(`\\b${size}\\b`, 'i').test(lower)) {
      return size.toUpperCase();
    }
  }
  return undefined;
}

function extractMaterial(text: string): string | undefined {
  const lower = text.toLowerCase();
  for (const mat of materialWords) {
    if (containsTerm(lower, mat)) {
      return mat.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  return undefined;
}

function extractAttributes(text: string): string[] {
  const lower = text.toLowerCase();
  const found: string[] = [];
  for (const attr of attributeWords) {
    if (containsTerm(lower, attr)) {
      found.push(attr);
    }
  }
  const translatedAttributes: Record<string, string> = {
    'orgánico': 'organic', organico: 'organic', vegano: 'vegan',
    impermeable: 'waterproof', natural: 'natural',
  };
  for (const [alias, canonical] of Object.entries(translatedAttributes)) {
    if (lower.includes(alias) && !found.includes(canonical)) found.push(canonical);
  }
  return found;
}

function extractSpecifications(text: string): Record<string, string> {
  const specs: Record<string, string> = {};
  const lower = text.toLowerCase();

  // RAM
  const ramMatch = lower.match(/(\d+)\s*gb\s*ram/);
  if (ramMatch) specs['RAM'] = `${ramMatch[1]}GB`;

  // Storage
  const storageMatch = lower.match(/(\d+)\s*(?:gb|tb)\s*(?:storage|memory|internal)/);
  if (storageMatch) {
    const unit = lower.includes('tb') ? 'TB' : 'GB';
    specs['Storage'] = `${storageMatch[1]}${unit}`;
  }

  // Display size
  const displayMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:inch|")/);
  if (displayMatch) specs['Display Size'] = `${displayMatch[1]} inch`;

  // Battery
  const batteryMatch = lower.match(/(\d+)\s*mah/);
  if (batteryMatch) specs['Battery'] = `${batteryMatch[1]}mAh`;

  // Processor
  const processorMatch = lower.match(/(snapdragon|intel|amd|apple|ryzen|core\s*i\d+)/i);
  if (processorMatch) specs['Processor'] = processorMatch[1];

  return specs;
}

function extractBrand(text: string): string | undefined {
  const brands = [
    'nike', 'adidas', 'puma', 'reebok', 'asics', 'new balance',
    'samsung', 'apple', 'google', 'oneplus', 'xiaomi', 'realme', 'vivo', 'oppo',
    'sony', 'bose', 'jbl', 'sennheiser',
    'hp', 'dell', 'lenovo', 'asus', 'acer', 'msi',
    'h&m', 'zara', 'uniqlo', 'levi', 'wrangler', 'allen solly', 'park avenue',
    'philips', 'prestige', 'pigeon', 'bajaj', 'havells',
    'neutrogena', 'olay', 'himalaya', "burts bees", 'the ordinary', 'minimalist',
    'nestle', 'amul', 'britannia', 'parle', 'haldiram',
    'wildcraft', 'skybags', 'american tourister', 'samsonite',
    'pedigree', 'drools', 'whiskas',
    'ikea', 'wakefit', 'sleepwell',
    'omron', 'fitbit', 'garmin',
    'duracell', 'eveready',
    'black decker', 'dyson', 'irobot',
    'optimum nutrition', 'muscleblaze', 'goli', 'nature made',
    'classmate', 'pilot', 'cello',
    'penguin', 'oxford',
    'boldfit', 'fitbox', 'kobo', 'sg',
    'firstcry', 'philips avent',
    'kitcat', 'flexi',
    'spigen', 'belkin',
    'walmart',
  ];

  const lower = text.toLowerCase();
  for (const brand of brands) {
    if (containsTerm(lower, brand)) {
      return brand.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  return undefined;
}

function extractProductName(text: string, intent: CommandIntent): string {
  let cleaned = text.toLowerCase();

  // Remove common filler words and intent phrases
  // Use word boundaries to avoid removing parts of words
  const removePatterns = [
    /\b(?:please|plz|kindly|would you|can you|could you)\b/gi,
    /\b(?:i want to|i need to|i'd like to|i would like to)\b/gi,
    /\b(?:add|put|include|buy|get|purchase)\b/gi,
    /\b(?:update|change|modify|set|make|adjust|edit)\b/gi,
    /\b(?:remove|delete|take off|drop|eliminate)\b/gi,
    /\b(?:find|search|show|look for|browse|compare|versus|vs)\b/gi,
    /\b(?:suggest|recommend|what else|alternatives?|substitutes?|similar(?: products?)?|instead)\b/gi,
    /\b(?:to my list|on my list|from my list|my list)\b/gi,
    /\b(?:to|from|off)\b/gi,
    /\b(?:the|some|few|couple of)\b/gi,
    /\b(?:i want|i need|i'd like|i would like)\b/gi,
    /\b(?:that|this|those|these)\b/gi,
    /\b(?:for me|for my|for a|for an)\b/gi,
    // Hindi (Roman script) and Spanish command/filler phrases.
    /\b(?:jodo|daalo|rakhna|hatado|nikaalo|badlo|dusra|khojo|dhundho|dikhao)\b/gi,
    /\b(?:añadir|agregar|poner|quitar|borrar|eliminar|cambiar|modificar|buscar|encontrar|mostrar|comparar|sugerir|recomendar)\b/gi,
    /\b(?:mujhe|meri|list mein|list me|por favor|quiero|necesito|a mi lista|de mi lista)\b/gi,
  ];

  for (const pattern of removePatterns) {
    cleaned = cleaned.replace(pattern, ' ');
  }

  // Remove articles only when they're standalone words (not part of product names)
  cleaned = cleaned.replace(/\b(?:a|an)\b/gi, ' ');

  // Remove extracted attributes from the name
  const pricePattern = /(?:under|below|less than|cheaper than|within|max|upto|up to|over|above|more than|at least|budget|set budget|between|menos de|más de)\s*(?:₹|\$|€|rs\.?\s*|inr\s*|usd\s*|eur\s*)?[\d,]+/gi;
  cleaned = cleaned.replace(pricePattern, ' ');

  // Remove quantities together with their unit and the optional connector in
  // phrases such as "2 bottles of water" or "dos botellas de agua".
  const numberPattern = /\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|ek|do|teen|chaar|paanch|chhe|saat|aath|nau|das|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|\d+)\s*(?:pieces?|pairs?|packs?|boxes?|bottles?|bags?|sets?|dozen|kg|g|ml|l|botellas?|paquetes?)?\s*(?:of|de)?\b/gi;
  cleaned = cleaned.replace(numberPattern, ' ');

  // Remove the property portion of update commands while keeping the item.
  if (intent === 'update_item') {
    cleaned = cleaned
      .replace(/\b(?:quantity|qty|amount|count)\s*(?:to|as)?\s*\d*\b/gi, ' ')
      .replace(/\b(?:size|color|colour|brand)\s*(?:to|as)?\s*[\w-]*\b/gi, ' ');
  }

  // Clean up
  cleaned = cleaned
    .replace(/\s+/g, ' ')
    .replace(/^\s+|\s+$/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const productTranslations: Record<string, string> = {
    'pasta de dientes': 'toothpaste', manzanas: 'apples', manzana: 'apple',
    plátanos: 'bananas', platanos: 'bananas', plátano: 'banana', platano: 'banana',
    leche: 'milk', pan: 'bread', agua: 'water', arroz: 'rice', café: 'coffee', cafe: 'coffee',
    'orgánico': 'organic', organico: 'organic',
    doodh: 'milk', seb: 'apples', kela: 'bananas', kele: 'bananas',
    pani: 'water', paani: 'water', chawal: 'rice',
  };
  for (const [translated, canonical] of Object.entries(productTranslations).sort(([a], [b]) => b.length - a.length)) {
    const escaped = translated.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    cleaned = cleaned.replace(new RegExp(`(^|\\s)${escaped}(?=\\s|$)`, 'gi'), (_match, prefix: string) => `${prefix}${canonical}`);
  }

  // If empty, return original
  if (!cleaned || cleaned.length < 2) {
    return text.replace(/[^\w\s]/g, '').trim().substring(0, 50);
  }

  return cleaned;
}

function detectIntent(text: string): CommandIntent {
  const lower = text.toLowerCase().trim();

  // Match translated action verbs before the English-only rules below. Sort by
  // length so phrases such as "mi lista" win over the shorter "lista" alias.
  const translatedAliasNames = new Set([
      'jodo', 'daalo', 'rakhna', 'hatado', 'nikaalo', 'badlo', 'dusra',
      'khojo', 'dhundho', 'dikhao', 'agregar', 'poner', 'quitar', 'borrar',
      'eliminar', 'cambiar', 'modificar', 'buscar', 'encontrar', 'mostrar',
      'comparar', 'alternativa', 'sustituto', 'sugerir', 'recomendar',
      'comprado', 'compré', 'ayuda', 'añadir',
    ]);
  const translatedAliases = Object.entries(intentAliases)
    .filter(([alias]) => translatedAliasNames.has(alias))
    .sort(([a], [b]) => b.length - a.length);

  for (const [alias, intent] of translatedAliases) {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(?:^|\\s)${escaped}(?=\\s|$)`, 'i').test(lower)) {
      return intent;
    }
  }

  // Check for help
  if (/\b(help|assist|guide|how do i|how to|what can you do|commands)\b/i.test(lower)) {
    return 'help';
  }

  // Check for undo
  if (/\b(undo|revert|go back)\b/i.test(lower)) {
    return 'undo';
  }

  // Check for mark purchased
  if (/\b(purchased|bought|done|completed|mark.*purchased|mark.*done|finished)\b/i.test(lower)) {
    return 'mark_purchased';
  }

  // Check for restore
  if (/\b(restore|unmark|undo purchase|put back)\b/i.test(lower)) {
    return 'restore_item';
  }

  // Check for clear completed
  if (/\b(clear.*completed|clear.*purchased|remove.*completed|remove.*purchased|clear.*done)\b/i.test(lower)) {
    return 'clear_purchased';
  }

  // Check for compare
  if (/\b(compare|versus|vs|difference between|comparing)\b/i.test(lower)) {
    return 'compare_products';
  }

  // Check for substitutes/alternatives - check BEFORE search and recommendations
  // This needs to be checked before 'suggest' matches ask_recommendations
  // Also check 'similar' without 'to' to catch 'show similar products'
  if (/\b(alternatives?|substitutes?|similar|instead of|other.*option|replace|show.*alternative|suggest.*alternative|recommend.*alternative)\b/i.test(lower)) {
    return 'ask_substitutes';
  }

  // Check for remove (check BEFORE read_list since 'off my list' contains 'my list')
  // Handle 'take X off' pattern where item name is between 'take' and 'off'
  if (/\b(remove|delete|take\s+\w+\s+off|take off|drop|eliminate|get rid)\b/i.test(lower)) {
    return 'remove_item';
  }

  // Check for read list (after remove to avoid 'take off my list' matching read_list)
  // Only match when there's no add/remove action verb
  if (/\b(shopping list|my list|what do i have|what's on|what is on|read.*list|view.*list)\b/i.test(lower)) {
    // Don't match if there's an add/put/buy verb (means they want to add TO the list)
    if (!/\b(add|put|include|buy|get|purchase|need|want)\b/i.test(lower)) {
      return 'read_list';
    }
  }

  if (/\b(mi lista|lista de compras)\b/i.test(lower)) {
    return 'read_list';
  }

  // Check for search
  if (/\b(find|search|show|look for|browse|display|where|which)\b/i.test(lower)) {
    return 'search_products';
  }

  // Check for update
  if (/\b(update|change|modify|set|make|adjust|edit)\b/i.test(lower)) {
    return 'update_item';
  }

  // Check for recommendations
  if (/\b(suggest|recommend|what else|ideas|suggestion|recommendation)\b/i.test(lower)) {
    return 'ask_recommendations';
  }

  // Default to add if it looks like adding something
  if (/\b(add|put|include|buy|get|purchase|need|want|i'd like|i would like|gift|birthday)\b/i.test(lower)) {
    return 'add_item';
  }

  // If it contains product-like words, assume search
  if (/\b(shoe|phone|laptop|shirt|coffee|headphone|book|milk|bread|rice)\b/i.test(lower)) {
    return 'search_products';
  }

  return 'unknown';
}

// ============================================================
// Main parser function
// ============================================================
export function parseCommand(text: string): ParsedCommand {
  const intent = detectIntent(text);
  const lower = text.toLowerCase();

  const price = extractPrice(text);
  const color = extractColor(text);
  const size = extractSize(text);
  const material = extractMaterial(text);
  const attributes = extractAttributes(text);
  const specifications = extractSpecifications(text);
  const brand = extractBrand(text);

  let quantity: number | undefined;
  let unit: string | undefined;

  // Extract quantity
  const qtyPatterns = [
    /(\d+)\s*(pieces?|pairs?|packs?|boxes?|bottles?|bags?|sets?|dozen|kg|g|ml|l|kilos?|grams?|litres?|liters?|botellas?|paquetes?)\b/i,
    /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|quarter|ek|do|teen|chaar|paanch|chhe|saat|aath|nau|das|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\s*(pieces?|pairs?|packs?|boxes?|bottles?|bags?|sets?|dozen|kg|g|ml|l|botellas?|paquetes?)?\b/i,
    /\b(a|an)\s+dozen\b/i,
    // Also match '3 t-shirts' pattern (number followed by word with hyphen)
    /(\d+)\s+\w+/i,
    // Bare number used by update commands: "make milk quantity 3".
    /\b(\d+)\b/i,
  ];

  for (const pattern of qtyPatterns) {
    const match = lower.match(pattern);
    if (match) {
      // Handle 'a dozen' or 'an dozen'
      if (match[0].includes('dozen')) {
        quantity = 12;
        unit = 'dozen';
        break;
      }
      const num = parseSpokenNumber(match[1]);
      if (num !== undefined) {
        quantity = num;
        if (match[2]) {
          const normalizedUnit = match[2].toLowerCase();
          unit = unitMap[normalizedUnit] || normalizedUnit;
        }
        break;
      }
    }
  }

  // If no quantity found but has "a" or "an" before a word
  if (quantity === undefined) {
    const aMatch = lower.match(/\b(a|an)\s+(\w)/);
    if (aMatch && intent === 'add_item') {
      quantity = 1;
    }
  }

  // Extract product name
  const productName = extractProductName(text, intent);

  // Calculate confidence
  let confidence = 0.5;
  if (intent !== 'unknown') confidence += 0.2;
  if (productName && productName.length > 2) confidence += 0.1;
  if (color || size || brand || material) confidence += 0.1;
  if (price.min || price.max) confidence += 0.1;

  return {
    intent,
    productName: productName || undefined,
    quantity,
    unit,
    brand,
    priceMin: price.min,
    priceMax: price.max,
    currency: price.currency || 'INR',
    color,
    size,
    material,
    attributes: attributes.length > 0 ? attributes : undefined,
    specifications: Object.keys(specifications).length > 0 ? specifications : undefined,
    rawText: text,
    confidence: Math.min(confidence, 1),
  };
}

/**
 * Parse a simple multi-item add command ("add milk and bread"). Attribute-rich
 * commands stay as one item so phrases such as "black and white shirt" are not
 * split accidentally.
 */
export function parseCommands(text: string): ParsedCommand[] {
  const command = parseCommand(text);
  if (
    command.intent !== 'add_item' ||
    !command.productName ||
    command.color ||
    command.size ||
    command.brand ||
    command.material
  ) {
    return [command];
  }

  const names = command.productName
    .split(/\s*(?:,|\band\b|\baur\b|\by\b)\s*/i)
    .map(name => name.trim())
    .filter(name => name.length > 1);

  if (names.length < 2) return [command];

  return names.map(productName => ({
    ...command,
    productName,
    quantity: 1,
    unit: 'piece',
    rawText: text,
  }));
}

// ============================================================
// Command descriptions for UI
// ============================================================
export function getCommandDescription(command: ParsedCommand): string {
  switch (command.intent) {
    case 'add_item':
      return `Add "${command.productName}" to shopping list`;
    case 'remove_item':
      return `Remove "${command.productName}" from list`;
    case 'update_item':
      return `Update "${command.productName}" details`;
    case 'search_products':
      return `Search for "${command.productName}"`;
    case 'compare_products':
      return `Compare products`;
    case 'ask_substitutes':
      return `Find alternatives for "${command.productName}"`;
    case 'ask_recommendations':
      return `Get recommendations`;
    case 'read_list':
      return 'Show shopping list';
    case 'mark_purchased':
      return `Mark "${command.productName}" as purchased`;
    case 'restore_item':
      return `Restore "${command.productName}"`;
    case 'clear_purchased':
      return 'Clear all purchased items';
    case 'undo':
      return 'Undo last action';
    case 'help':
      return 'Show available commands';
    default:
      return `I couldn't understand the command. Please try again.`;
  }
}
