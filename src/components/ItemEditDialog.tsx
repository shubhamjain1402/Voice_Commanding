import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { useUIStore, useShoppingListStore, useSettingsStore } from '../store';
import { ProductCategory } from '../types';
import { getAllCategories } from '../lib/categorization';

export function ItemEditDialog() {
  const { editingItem, showItemEditDialog, setShowItemEditDialog } = useUIStore();
  const updateItem = useShoppingListStore(s => s.updateItem);
  const addToast = useUIStore(s => s.addToast);

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('piece');
  const [category, setCategory] = useState<ProductCategory>('Other');
  const [brand, setBrand] = useState('');
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [priceTarget, setPriceTarget] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setQuantity(editingItem.quantity);
      setUnit(editingItem.unit);
      setCategory(editingItem.category);
      setBrand(editingItem.brand || '');
      setColor(editingItem.color || '');
      setSize(editingItem.size || '');
      setPriceTarget(editingItem.priceTarget?.toString() || '');
      setNotes(editingItem.notes || '');
    }
  }, [editingItem]);

  if (!showItemEditDialog || !editingItem) return null;

  const handleSave = async () => {
    await updateItem(editingItem.id, {
      name,
      normalizedName: name.toLowerCase(),
      quantity,
      unit,
      category,
      brand: brand || undefined,
      color: color || undefined,
      size: size || undefined,
      priceTarget: priceTarget ? parseFloat(priceTarget) : undefined,
      notes: notes || undefined,
    });
    addToast(`Updated ${name}`, 'success');
    setShowItemEditDialog(false);
  };

  const categories = getAllCategories();

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50" role="dialog" aria-modal="true" aria-labelledby="edit-title">
      <div className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-white p-6 shadow-xl max-h-[80vh] overflow-y-auto">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="edit-title" className="text-lg font-semibold text-gray-900">Edit Item</h2>
          <button
            onClick={() => setShowItemEditDialog(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              id="edit-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          {/* Quantity & Unit */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-qty" className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input
                id="edit-qty"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div>
              <label htmlFor="edit-unit" className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
              <select
                id="edit-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              >
                <option value="piece">Piece</option>
                <option value="kg">Kilogram</option>
                <option value="g">Gram</option>
                <option value="L">Litre</option>
                <option value="ml">Millilitre</option>
                <option value="pair">Pair</option>
                <option value="pack">Pack</option>
                <option value="box">Box</option>
                <option value="bottle">Bottle</option>
                <option value="dozen">Dozen</option>
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="edit-category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              id="edit-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategory)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div>
            <label htmlFor="edit-brand" className="block text-sm font-medium text-gray-700 mb-1">Brand (optional)</label>
            <input
              id="edit-brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g. Nike, Samsung"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          {/* Color & Size */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-color" className="block text-sm font-medium text-gray-700 mb-1">Color (optional)</label>
              <input
                id="edit-color"
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g. Black"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div>
              <label htmlFor="edit-size" className="block text-sm font-medium text-gray-700 mb-1">Size (optional)</label>
              <input
                id="edit-size"
                type="text"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="e.g. M, 9, 10"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>

          {/* Price Target */}
          <div>
            <label htmlFor="edit-price" className="block text-sm font-medium text-gray-700 mb-1">Budget / Price Target (optional)</label>
            <input
              id="edit-price"
              type="number"
              min="0"
              value={priceTarget}
              onChange={(e) => setPriceTarget(e.target.value)}
              placeholder="e.g. 5000"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="edit-notes" className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
            <textarea
              id="edit-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Any additional notes..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => setShowItemEditDialog(false)}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-600"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
