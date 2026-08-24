import React from 'react';
import { Settings, Globe, Volume2, DollarSign, Tag, Trash2, Info, Shield } from 'lucide-react';
import { useSettingsStore, useUIStore } from '../store';
import { ProductCategory } from '../types';
import { getAllCategories } from '../lib/categorization';

export function SettingsPage() {
  const settings = useSettingsStore();
  const showConfirm = useUIStore(s => s.showConfirm);
  const addToast = useUIStore(s => s.addToast);

  const categories = getAllCategories();

  const handleResetData = () => {
    showConfirm(async () => {
      localStorage.clear();
      addToast('All data has been reset', 'success');
      window.location.reload();
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Settings className="h-5 w-5 text-primary-500" />
        <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
      </div>

      {/* Speech Settings */}
      <div className="rounded-xl border border-gray-100 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <Volume2 className="h-4 w-4 text-primary-500" />
          <h3 className="text-sm font-semibold text-gray-900">Speech & Voice</h3>
        </div>

        <div className="space-y-4">
          {/* Language */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Speech Recognition Language</label>
            <select
              value={settings.speechLanguage}
              onChange={(e) => settings.setSpeechLanguage(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
            >
              <option value="en-US">English (US)</option>
              <option value="hi-IN">Hindi (India)</option>
              <option value="es-ES">Spanish (Spain)</option>
            </select>
          </div>

          {/* Spoken Confirmations */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Spoken Confirmations</p>
              <p className="text-xs text-gray-500">Hear voice feedback for actions</p>
            </div>
            <button
              onClick={() => settings.setSpokenConfirmations(!settings.spokenConfirmations)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                settings.spokenConfirmations ? 'bg-primary-500' : 'bg-gray-300'
              }`}
              role="switch"
              aria-checked={settings.spokenConfirmations}
              aria-label="Toggle spoken confirmations"
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  settings.spokenConfirmations ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Currency */}
      <div className="rounded-xl border border-gray-100 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="h-4 w-4 text-primary-500" />
          <h3 className="text-sm font-semibold text-gray-900">Currency</h3>
        </div>
        <select
          value={settings.currency}
          onChange={(e) => settings.setCurrency(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
        >
          <option value="INR">Indian Rupee (₹)</option>
          <option value="USD">US Dollar ($)</option>
          <option value="EUR">Euro (€)</option>
        </select>
      </div>

      {/* Preferences */}
      <div className="rounded-xl border border-gray-100 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <Tag className="h-4 w-4 text-primary-500" />
          <h3 className="text-sm font-semibold text-gray-900">Preferences</h3>
        </div>

        <div className="space-y-4">
          {/* Dietary Preferences */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Dietary / Lifestyle Preferences</label>
            <div className="flex flex-wrap gap-2">
              {['organic', 'vegan', 'vegetarian', 'gluten-free', 'dairy-free', 'eco-friendly', 'cruelty-free'].map(pref => (
                <button
                  key={pref}
                  onClick={() => {
                    const prefs = settings.dietaryPreferences.includes(pref)
                      ? settings.dietaryPreferences.filter(p => p !== pref)
                      : [...settings.dietaryPreferences, pref];
                    settings.setDietaryPreferences(prefs);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    settings.dietaryPreferences.includes(pref)
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Brands */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Preferred Brands (comma-separated)</label>
            <input
              type="text"
              value={settings.preferredBrands.join(', ')}
              onChange={(e) => settings.setPreferredBrands(e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
              placeholder="e.g. Nike, Samsung, Apple"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
            />
          </div>

          {/* Budget Preference */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Budget Preference</label>
            <select
              value={settings.budgetPreference}
              onChange={(e) => settings.setBudgetPreference(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
            >
              <option value="budget">Budget-friendly</option>
              <option value="medium">Mid-range</option>
              <option value="premium">Premium</option>
            </select>
          </div>
        </div>
      </div>

      {/* Privacy */}
      <div className="rounded-xl border border-gray-100 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="h-4 w-4 text-primary-500" />
          <h3 className="text-sm font-semibold text-gray-900">Privacy</h3>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          Voice recognition is processed by your browser's speech API. We do not store raw voice recordings.
          Only your shopping actions, typed commands, and preferences are saved locally on your device.
          When Firebase is configured, data is synced to your personal Firestore account.
        </p>
      </div>

      {/* Data Management */}
      <div className="rounded-xl border border-gray-100 bg-white p-4">
        <div className="flex items-center gap-2 mb-3">
          <Trash2 className="h-4 w-4 text-red-500" />
          <h3 className="text-sm font-semibold text-gray-900">Data Management</h3>
        </div>
        <button
          onClick={handleResetData}
          className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors"
        >
          Reset All Demo Data
        </button>
        <p className="mt-2 text-xs text-gray-500">
          This will clear all shopping list items, purchase history, and preferences.
        </p>
      </div>

      {/* App Info */}
      <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Info className="h-4 w-4 text-gray-500" />
          <h3 className="text-sm font-semibold text-gray-700">About ShopVoice</h3>
        </div>
        <p className="text-xs text-gray-500">Version 1.0.0</p>
        <p className="text-xs text-gray-500">Voice-powered shopping assistant for all your needs.</p>
      </div>
    </div>
  );
}
