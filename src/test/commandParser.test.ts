import { describe, it, expect } from 'vitest';
import { parseCommand, getCommandDescription } from '../lib/commandParser';

describe('Command Parser', () => {
  describe('Intent Detection', () => {
    it('detects add intent', () => {
      const result = parseCommand('Add milk');
      expect(result.intent).toBe('add_item');
    });

    it('detects add intent with variations', () => {
      expect(parseCommand('I want to buy a blue shirt').intent).toBe('add_item');
      expect(parseCommand('Put an iPhone charger on my list').intent).toBe('add_item');
      expect(parseCommand('I need a laptop bag').intent).toBe('add_item');
    });

    it('detects remove intent', () => {
      expect(parseCommand('Remove milk').intent).toBe('remove_item');
      expect(parseCommand('Delete the headphones').intent).toBe('remove_item');
      expect(parseCommand('Take headphones off my list').intent).toBe('remove_item');
    });

    it('detects search intent', () => {
      expect(parseCommand('Find organic coffee').intent).toBe('search_products');
      expect(parseCommand('Search for black sneakers').intent).toBe('search_products');
      expect(parseCommand('Show me medium blue jeans').intent).toBe('search_products');
    });

    it('detects update intent', () => {
      expect(parseCommand('Change shoe size to 9').intent).toBe('update_item');
      expect(parseCommand('Make the t-shirt quantity 3').intent).toBe('update_item');
      expect(parseCommand('Change the phone color to blue').intent).toBe('update_item');
    });

    it('detects mark purchased intent', () => {
      expect(parseCommand('Mark the white shirt as purchased').intent).toBe('mark_purchased');
      expect(parseCommand('I bought the headphones').intent).toBe('mark_purchased');
    });

    it('detects read list intent', () => {
      expect(parseCommand('What is on my shopping list').intent).toBe('read_list');
      expect(parseCommand('Show my list').intent).toBe('read_list');
    });

    it('detects undo intent', () => {
      expect(parseCommand('Undo').intent).toBe('undo');
      expect(parseCommand('Go back').intent).toBe('undo');
    });

    it('detects help intent', () => {
      expect(parseCommand('Help').intent).toBe('help');
      expect(parseCommand('What can you do').intent).toBe('help');
    });

    it('detects substitute intent', () => {
      expect(parseCommand('Suggest alternatives to Nike shoes').intent).toBe('ask_substitutes');
      expect(parseCommand('Show similar products').intent).toBe('ask_substitutes');
    });

    it('detects recommendation intent', () => {
      expect(parseCommand('Recommend something').intent).toBe('ask_recommendations');
      expect(parseCommand('What else should I buy').intent).toBe('ask_recommendations');
    });
  });

  describe('Quantity Extraction', () => {
    it('extracts numeric quantities', () => {
      const result = parseCommand('Add 3 t-shirts');
      expect(result.quantity).toBe(3);
    });

    it('extracts word quantities', () => {
      expect(parseCommand('Add two shirts').quantity).toBe(2);
      expect(parseCommand('Add five notebooks').quantity).toBe(5);
      expect(parseCommand('Add a dozen pens').quantity).toBe(12);
    });

    it('extracts quantity with units', () => {
      const result = parseCommand('Add 2 kg rice');
      expect(result.quantity).toBe(2);
      expect(result.unit).toBe('kg');
    });

    it('extracts pairs', () => {
      const result = parseCommand('Add three pairs of socks');
      expect(result.quantity).toBe(3);
      expect(result.unit).toBe('pair');
    });
  });

  describe('Color Extraction', () => {
    it('extracts colors', () => {
      expect(parseCommand('Add black running shoes').color).toBe('Black');
      expect(parseCommand('Find a blue shirt').color).toBe('Blue');
      expect(parseCommand('Show red sneakers').color).toBe('Red');
    });

    it('extracts multi-word colors', () => {
      expect(parseCommand('Add dark blue jeans').color).toBe('Dark Blue');
    });
  });

  describe('Size Extraction', () => {
    it('extracts letter sizes', () => {
      expect(parseCommand('Add medium shirt').size).toBe('Medium');
      expect(parseCommand('Find size large').size).toBe('Large');
    });

    it('extracts number sizes', () => {
      expect(parseCommand('Find size 9 shoes').size).toBe('9');
    });
  });

  describe('Brand Extraction', () => {
    it('extracts brand names', () => {
      expect(parseCommand('Find Samsung phone').brand).toBe('Samsung');
      expect(parseCommand('Add Nike shoes').brand).toBe('Nike');
      expect(parseCommand('Show Apple products').brand).toBe('Apple');
    });
  });

  describe('Price Extraction', () => {
    it('extracts max price with "under"', () => {
      const result = parseCommand('Find shoes under 5000');
      expect(result.priceMax).toBe(5000);
    });

    it('extracts price range', () => {
      const result = parseCommand('Find shoes between 1000 and 5000');
      expect(result.priceMin).toBe(1000);
      expect(result.priceMax).toBe(5000);
    });

    it('extracts currency', () => {
      expect(parseCommand('Find shoes under 5000 rupees').currency).toBe('INR');
      expect(parseCommand('Find shoes under 50 dollars').currency).toBe('USD');
    });
  });

  describe('Specification Extraction', () => {
    it('extracts RAM', () => {
      const result = parseCommand('Find laptop with 16 GB RAM');
      expect(result.specifications?.RAM).toBe('16GB');
    });

    it('extracts storage', () => {
      const result = parseCommand('Find phone with 256GB storage');
      expect(result.specifications?.Storage).toBe('256GB');
    });

    it('extracts display size', () => {
      const result = parseCommand('Find 15 inch laptop');
      expect(result.specifications?.['Display Size']).toBe('15 inch');
    });
  });

  describe('Material Extraction', () => {
    it('extracts materials', () => {
      expect(parseCommand('Add cotton t-shirt').material).toBe('Cotton');
      expect(parseCommand('Find leather jacket').material).toBe('Leather');
    });
  });

  describe('Attribute Extraction', () => {
    it('extracts product attributes', () => {
      const result = parseCommand('Find organic coffee');
      expect(result.attributes).toContain('organic');

      const waterproof = parseCommand('Find waterproof jacket');
      expect(waterproof.attributes).toContain('waterproof');
    });
  });

  describe('Product Name Extraction', () => {
    it('extracts product names', () => {
      expect(parseCommand('Add milk').productName).toContain('milk');
      expect(parseCommand('Find running shoes').productName).toContain('running shoes');
    });
  });

  describe('Confidence Score', () => {
    it('returns higher confidence for clear commands', () => {
      const result = parseCommand('Add two black Nike running shoes under 5000');
      expect(result.confidence).toBeGreaterThan(0.7);
    });

    it('returns lower confidence for unclear commands', () => {
      const result = parseCommand('thing');
      expect(result.confidence).toBeLessThan(0.7);
    });
  });

  describe('Raw Text Preserved', () => {
    it('preserves original text', () => {
      const text = 'Add two black Nike running shoes';
      const result = parseCommand(text);
      expect(result.rawText).toBe(text);
    });
  });
});

describe('getCommandDescription', () => {
  it('generates descriptions for add commands', () => {
    const cmd = parseCommand('Add milk');
    expect(getCommandDescription(cmd)).toContain('Add');
    expect(getCommandDescription(cmd)).toContain('milk');
  });

  it('generates descriptions for remove commands', () => {
    const cmd = parseCommand('Remove headphones');
    expect(getCommandDescription(cmd)).toContain('Remove');
  });

  it('generates descriptions for search commands', () => {
    const cmd = parseCommand('Find Samsung phone');
    expect(getCommandDescription(cmd)).toContain('Search');
  });
});
