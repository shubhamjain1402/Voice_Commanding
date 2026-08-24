export interface VoiceRecognitionCallbacks {
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (error: string) => void;
  onEnd: () => void;
  onStart: () => void;
  onPermissionDenied: () => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error?: string;
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export interface VoiceRecognitionService {
  start: (lang?: string) => void;
  stop: () => void;
  abort: () => void;
  isSupported: () => boolean;
  isListening: () => boolean;
}

class WebSpeechRecognition implements VoiceRecognitionService {
  private recognition: BrowserSpeechRecognition | null = null;
  private isCurrentlyListening = false;
  private callbacks: VoiceRecognitionCallbacks;
  private lang: string = 'en-US';

  constructor(callbacks: VoiceRecognitionCallbacks) {
    this.callbacks = callbacks;
    this.initRecognition();
  }

  private initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = this.lang;
    this.recognition.maxAlternatives = 1;

    this.recognition.onstart = () => {
      this.isCurrentlyListening = true;
      this.callbacks.onStart();
    };

    this.recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      if (finalTranscript) {
        this.callbacks.onResult(finalTranscript.trim(), true);
      } else if (interimTranscript) {
        this.callbacks.onResult(interimTranscript.trim(), false);
      }
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      this.isCurrentlyListening = false;

      switch (event.error) {
        case 'not-allowed':
          this.callbacks.onPermissionDenied();
          this.callbacks.onError('Microphone permission was denied. Please allow microphone access in your browser settings.');
          break;
        case 'no-speech':
          this.callbacks.onError('No speech detected. Please try speaking again.');
          break;
        case 'audio-capture':
          this.callbacks.onError('No microphone found. Please check your audio input device.');
          break;
        case 'network':
          this.callbacks.onError('Network error occurred. Speech recognition requires an internet connection.');
          break;
        case 'aborted':
          // Normal abort, no error message needed
          break;
        case 'service-not-available':
          this.callbacks.onError('Speech recognition service is unavailable. Please try again later.');
          break;
        default:
          this.callbacks.onError(`Speech recognition error: ${event.error || 'Unknown error'}`);
      }

      this.callbacks.onEnd();
    };

    this.recognition.onend = () => {
      this.isCurrentlyListening = false;
      this.callbacks.onEnd();
    };
  }

  start(lang?: string) {
    if (!this.recognition) {
      this.callbacks.onError('Speech recognition is not supported in this browser.');
      return;
    }

    if (this.isCurrentlyListening) {
      this.stop();
    }

    if (lang) {
      this.lang = lang;
      this.recognition.lang = lang;
    }

    try {
      this.recognition.start();
    } catch {
      // Already started or other error
      this.callbacks.onError('Failed to start speech recognition. Please try again.');
    }
  }

  stop() {
    if (this.recognition && this.isCurrentlyListening) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore errors on stop
      }
    }
  }

  abort() {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch {
        // Ignore errors on abort
      }
      this.isCurrentlyListening = false;
    }
  }

  isSupported(): boolean {
    return !!window.SpeechRecognition || !!window.webkitSpeechRecognition;
  }

  isListening(): boolean {
    return this.isCurrentlyListening;
  }
}

// ============================================================
// Speech Synthesis
// ============================================================
let speechEnabled = true;

export function setSpeechEnabled(enabled: boolean) {
  speechEnabled = enabled;
}

export function speak(text: string) {
  if (!speechEnabled || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

// ============================================================
// Factory function
// ============================================================
export function createVoiceRecognition(callbacks: VoiceRecognitionCallbacks): VoiceRecognitionService {
  return new WebSpeechRecognition(callbacks);
}

export function isSpeechRecognitionSupported(): boolean {
  return !!window.SpeechRecognition || !!window.webkitSpeechRecognition;
}
