import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useUIStore } from '../store';

export function ConfirmDialog() {
  const { showConfirmDialog, confirmDialogAction, hideConfirm } = useUIStore();

  if (!showConfirmDialog) return null;

  const handleConfirm = () => {
    confirmDialogAction?.();
    hideConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
          </div>
          <h2 id="confirm-title" className="text-lg font-semibold text-gray-900">Confirm Action</h2>
        </div>
        <p className="mb-6 text-sm text-gray-600">Are you sure you want to proceed? This action may not be undoable.</p>
        <div className="flex gap-3">
          <button
            onClick={hideConfirm}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
