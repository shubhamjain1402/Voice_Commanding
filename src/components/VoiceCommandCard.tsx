import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, MicOff, Send, Loader2 } from 'lucide-react';
import { useVoiceStore, useUIStore, useShoppingListStore, useSearchStore, useSettingsStore, useSuggestionsStore } from '../store';
import { parseCommands, getCommandDescription } from '../lib/commandParser';
import { createVoiceRecognition, speak, VoiceRecognitionService } from '../services/voiceRecognition';
import { categorizeItem } from '../lib/categorization';
import { ParsedCommand, ShoppingListItem } from '../types';
import { toCatalogPrice } from '../services/productSearch';

export function VoiceCommandCard() {
  const [textInput, setTextInput] = useState('');
  const [parsedCommand, setParsedCommand] = useState<ParsedCommand | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const textInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<VoiceRecognitionService | null>(null);

  const voice = useVoiceStore();
  const ui = useUIStore();
  const list = useShoppingListStore();
  const search = useSearchStore();
  const settings = useSettingsStore();
  const addItem = useShoppingListStore(s => s.addItem);
  const removeItem = useShoppingListStore(s => s.removeItem);
  const markPurchased = useShoppingListStore(s => s.markPurchased);
  const restoreItem = useShoppingListStore(s => s.restoreItem);
  const clearPurchased = useShoppingListStore(s => s.clearPurchased);
  const undoLastAction = useShoppingListStore(s => s.undoLastAction);
  const updateItem = useShoppingListStore(s => s.updateItem);
  const getItemByName = useShoppingListStore(s => s.getItemByName);
  const loadSubstituteSuggestions = useSuggestionsStore(s => s.loadSubstituteSuggestions);
  const setVoiceSupported = useVoiceStore(s => s.setSupported);

  const executeCommand = useCallback(async (command: ParsedCommand, source: 'voice' | 'typed' = 'voice') => {
    const addToast = ui.addToast;

    switch (command.intent) {
      case 'add_item': {
        const category = categorizeItem(command.productName || '');
        await addItem({
          name: command.productName || 'Unknown item',
          normalizedName: (command.productName || '').toLowerCase(),
          quantity: command.quantity || 1,
          unit: command.unit || 'piece',
          category,
          completed: false,
          priceTarget: command.priceMax,
          brand: command.brand,
          color: command.color,
          size: command.size,
          specifications: command.specifications,
          source,
        });
        addToast(`Added ${command.quantity || 1} ${command.productName} to your list`, 'success');
        if (settings.spokenConfirmations) {
          speak(`Added ${command.quantity || 1} ${command.productName} to your list`);
        }
        break;
      }
      case 'remove_item': {
        const item = getItemByName(command.productName || '');
        if (item) {
          await removeItem(item.id);
          addToast(`Removed ${command.productName} from your list`, 'success');
          if (settings.spokenConfirmations) {
            speak(`Removed ${command.productName} from your list`);
          }
        } else {
          addToast(`Could not find "${command.productName}" in your list`, 'warning');
        }
        break;
      }
      case 'update_item': {
        const item = getItemByName(command.productName || '');
        if (item) {
          const updates: Partial<ShoppingListItem> = {};
          if (command.quantity) updates.quantity = command.quantity;
          if (command.color) updates.color = command.color;
          if (command.size) updates.size = command.size;
          if (command.brand) updates.brand = command.brand;
          if (command.specifications) updates.specifications = command.specifications;
          await updateItem(item.id, updates);
          addToast(`Updated ${command.productName}`, 'success');
        } else {
          addToast(`Could not find "${command.productName}" in your list`, 'warning');
        }
        break;
      }
      case 'search_products': {
        search.setQuery(command.productName || '');
        search.setFilters({
          query: command.productName,
          brand: command.brand,
          priceMax: toCatalogPrice(command.priceMax, command.currency),
          priceMin: toCatalogPrice(command.priceMin, command.currency),
          color: command.color,
          size: command.size,
          attributes: command.attributes,
          specifications: command.specifications,
        });
        search.search();
        ui.setActiveTab('search');
        addToast(`Searching for "${command.productName}"`, 'info');
        break;
      }
      case 'mark_purchased': {
        const item = getItemByName(command.productName || '');
        if (item) {
          await markPurchased(item.id);
          addToast(`Marked ${command.productName} as purchased`, 'success');
          if (settings.spokenConfirmations) {
            speak(`Marked ${command.productName} as purchased`);
          }
        } else {
          addToast(`Could not find "${command.productName}" in your list`, 'warning');
        }
        break;
      }
      case 'restore_item': {
        const item = getItemByName(command.productName || '');
        if (item) {
          await restoreItem(item.id);
          addToast(`Restored ${command.productName}`, 'success');
        } else {
          addToast(`Could not find "${command.productName}" in your list`, 'warning');
        }
        break;
      }
      case 'clear_purchased': {
        ui.showConfirm(async () => {
          await clearPurchased();
          addToast('Cleared all purchased items', 'success');
        });
        break;
      }
      case 'undo': {
        await undoLastAction();
        addToast('Undid last action', 'success');
        break;
      }
      case 'read_list': {
        ui.setActiveTab('list');
        const items = list.items.filter(i => !i.completed);
        if (items.length > 0) {
          addToast(`You have ${items.length} items on your list`, 'info');
          if (settings.spokenConfirmations) {
            speak(`You have ${items.length} items on your list`);
          }
        } else {
          addToast('Your shopping list is empty', 'info');
        }
        break;
      }
      case 'ask_recommendations': {
        ui.setActiveTab('suggestions');
        addToast('Here are some suggestions for you', 'info');
        break;
      }
      case 'ask_substitutes': {
        const count = await loadSubstituteSuggestions(command.productName || '');
        if (count > 0) {
          ui.setActiveTab('suggestions');
          addToast(`Found ${count} alternative${count === 1 ? '' : 's'} for ${command.productName}`, 'info');
        } else {
          addToast(`No alternatives found for "${command.productName}"`, 'warning');
        }
        break;
      }
      case 'help': {
        addToast('Try commands like: Add milk, Find shoes under 5000, Remove headphones, Show my list', 'info', 5000);
        break;
      }
      default: {
        addToast('I could not understand the command. Please try again.', 'warning');
      }
    }
  }, [list, search, ui, settings, addItem, removeItem, markPurchased, restoreItem, clearPurchased, undoLastAction, updateItem, getItemByName, loadSubstituteSuggestions]);

  const processCommand = useCallback(async (text: string, source: 'voice' | 'typed' = 'voice') => {
    if (!text.trim()) return;

    setIsProcessing(true);
    try {
      const commands = parseCommands(text);
      const command = commands[0];
      setParsedCommand(command);

      // Show confirmation for low confidence or uncertain commands.
      if (command.confidence < 0.7 || command.intent === 'unknown') {
        setShowConfirmation(true);
        return;
      }

      for (const parsed of commands) {
        await executeCommand(parsed, source);
      }
    } catch (error) {
      console.error('Failed to process shopping command', error);
      ui.addToast('That command could not be completed. Please try again.', 'error');
    } finally {
      setIsProcessing(false);
    }
  }, [executeCommand, ui]);

  // Initialize voice recognition
  useEffect(() => {
    const checkSupport = () => {
      const supported = !!window.SpeechRecognition || !!window.webkitSpeechRecognition;
      setVoiceSupported(supported);
    };
    checkSupport();
  }, [setVoiceSupported]);

  const toggleListening = useCallback(() => {
    if (voice.isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      voice.setListening(false);
    } else {
      voice.setError(null);

      const recognition = createVoiceRecognition({
        onResult: (transcript, isFinal) => {
          if (isFinal) {
            voice.setTranscript(transcript);
            processCommand(transcript, 'voice');
          } else {
            voice.setInterimTranscript(transcript);
          }
        },
        onError: (error) => {
          voice.setError(error);
          voice.setListening(false);
        },
        onEnd: () => {
          voice.setListening(false);
        },
        onStart: () => {
          voice.setListening(true);
        },
        onPermissionDenied: () => {
          voice.setPermissionDenied(true);
        },
      });

      recognitionRef.current = recognition;
      recognition.start(settings.speechLanguage);
    }
  }, [voice, settings.speechLanguage, processCommand]);

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim()) {
      voice.setTranscript(textInput);
      processCommand(textInput, 'typed');
      setTextInput('');
    }
  };

  const handleConfirmCommand = () => {
    if (parsedCommand) {
      executeCommand(parsedCommand);
    }
    setShowConfirmation(false);
    setParsedCommand(null);
  };

  const handleCancelCommand = () => {
    setShowConfirmation(false);
    setParsedCommand(null);
  };

  return (
    <div className="rounded-2xl bg-white p-4 shadow-md border border-gray-100">
      {/* Voice Error */}
      {voice.error && (
        <div className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          {voice.error}
        </div>
      )}

      {/* Transcript Display */}
      {(voice.transcript || voice.interimTranscript) && (
        <div className="mb-3 rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500 mb-1">Recognized:</p>
          <p className="text-sm text-gray-800">
            {voice.transcript}
            {voice.interimTranscript && (
              <span className="text-gray-400">{voice.interimTranscript}</span>
            )}
          </p>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmation && parsedCommand && (
        <div className="mb-3 rounded-lg bg-blue-50 p-3 border border-blue-200">
          <p className="text-xs text-blue-600 mb-1">Interpreted command:</p>
          <p className="text-sm font-medium text-blue-800 mb-2">{getCommandDescription(parsedCommand)}</p>
          <div className="flex gap-2">
            <button
              onClick={handleConfirmCommand}
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              Confirm
            </button>
            <button
              onClick={handleCancelCommand}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Mic Button and Text Input */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleListening}
          disabled={!voice.isSupported}
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
            voice.isListening
              ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-200'
              : 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-200'
          } ${!voice.isSupported ? 'opacity-50 cursor-not-allowed' : ''}`}
          aria-label={voice.isListening ? 'Stop listening' : 'Start voice command'}
        >
          {isProcessing ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : voice.isListening ? (
            <MicOff className="h-6 w-6" />
          ) : (
            <Mic className="h-6 w-6" />
          )}
        </button>

        <form onSubmit={handleTextSubmit} className="flex min-w-0 flex-1 gap-2">
          <input
            ref={textInputRef}
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Type a command or use voice..."
            className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            aria-label="Command input"
          />
          <button
            type="submit"
            disabled={!textInput.trim()}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            aria-label="Send command"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>

      {/* Listening indicator */}
      {voice.isListening && (
        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-primary-600">
          <div className="flex gap-1">
            <span className="h-2 w-1 animate-bounce rounded-full bg-primary-500" style={{ animationDelay: '0ms' }} />
            <span className="h-3 w-1 animate-bounce rounded-full bg-primary-500" style={{ animationDelay: '150ms' }} />
            <span className="h-2 w-1 animate-bounce rounded-full bg-primary-500" style={{ animationDelay: '300ms' }} />
            <span className="h-4 w-1 animate-bounce rounded-full bg-primary-500" style={{ animationDelay: '450ms' }} />
            <span className="h-2 w-1 animate-bounce rounded-full bg-primary-500" style={{ animationDelay: '600ms' }} />
          </div>
          <span>Listening...</span>
        </div>
      )}

      {/* Unsupported message */}
      {!voice.isSupported && (
        <p className="mt-2 text-center text-xs text-gray-500">
          Voice recognition is not supported in this browser. You can still type commands.
        </p>
      )}
    </div>
  );
}
