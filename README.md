# 🛒 ShopVoice - Voice Command Shopping Assistant

A production-quality, voice-powered shopping assistant for general-purpose shopping across all product categories.

## 🌟 Features

- **Voice-First Experience**: Speak naturally to add, remove, search, and manage shopping items
- **Universal Shopping**: Supports groceries, clothing, electronics, home items, books, beauty products, pet supplies, sports equipment, and more
- **Multi-Language Voice**: English (US), Hindi (India), and Spanish (Spain)
- **Smart NLP Parser**: Understands natural commands like "Add two black t-shirts in medium"
- **Product Search**: Search 65+ demo products with filters for brand, price, color, size, and attributes
- **Smart Recommendations**: History-based, seasonal, substitute, and preference-driven suggestions
- **Product Comparison**: Compare up to 3 products side-by-side
- **Persistent Data**: Uses localStorage by default, Firebase when configured
- **Mobile-First UI**: Clean, modern design optimized for mobile devices
- **Accessible**: Fully keyboard accessible with proper ARIA labels

## 🎤 Supported Voice Commands

| Command | Example |
|---------|---------|
| Add item | "Add milk to my list" |
| Add with attributes | "Add two black t-shirts in medium" |
| Remove item | "Remove headphones" |
| Update item | "Change shoe size to 9" |
| Search products | "Find Samsung phone under 30000" |
| Mark purchased | "Mark white shirt as purchased" |
| Show list | "What's on my shopping list?" |
| Get suggestions | "Suggest alternatives to Nike shoes" |
| Clear purchased | "Clear completed items" |
| Undo | "Undo last action" |
| Help | "Help" |

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **State Management**: Zustand with persistence middleware
- **Voice**: Web Speech API (browser-native)
- **Icons**: Lucide React
- **Testing**: Vitest, React Testing Library
- **Backend**: Firebase Auth, Firestore (optional)
- **Deployment**: Firebase Hosting

## 📁 Architecture

```
src/
├── components/          # Reusable UI components
│   ├── VoiceCommandCard.tsx
│   ├── ShoppingList.tsx
│   ├── ShoppingListItem.tsx
│   ├── ProductCard.tsx
│   ├── SuggestionCard.tsx
│   ├── ItemEditDialog.tsx
│   ├── CompareProductsView.tsx
│   ├── ProductDetailsModal.tsx
│   ├── Toast.tsx
│   ├── ConfirmDialog.tsx
│   └── EmptyState.tsx
├── pages/               # Page views
│   ├── HomePage.tsx
│   ├── SearchPage.tsx
│   ├── SuggestionsPage.tsx
│   ├── HistoryPage.tsx
│   └── SettingsPage.tsx
├── store/               # Zustand stores
│   └── index.ts
├── lib/                 # Utilities
│   ├── commandParser.ts
│   └── categorization.ts
├── services/            # Business logic
│   ├── voiceRecognition.ts
│   ├── productSearch.ts
│   ├── suggestions.ts
│   └── storage/
│       └── StorageRepository.ts
├── data/                # Mock data
│   ├── productCatalog.ts
│   ├── substitutes.ts
│   └── seasonalRecommendations.ts
└── types/               # TypeScript types
    └── index.ts
```

## 🚀 Local Development

### Prerequisites
- Node.js 18+ and npm
- Modern browser with Web Speech API support (Chrome, Edge, Safari)

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd voice-shopping-assistant

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Environment Variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

For local development without Firebase, the app uses localStorage automatically.

## 🔥 Firebase Setup (Optional)

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" and follow the setup wizard
3. Enable Authentication (Anonymous + Google sign-in)
4. Create a Firestore database

### 2. Configure Environment Variables

Add your Firebase config to `.env`:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### 3. Firebase Hosting Deployment

```bash
# Login to Firebase
firebase login

# Add your project
firebase use --add

# Deploy
npm run build
firebase deploy
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage

Tests cover:
- Command parsing (add, remove, update, search commands)
- Quantity extraction (numbers, words, units)
- Color, size, brand, and price extraction
- Category mapping
- Product filtering and sorting
- Suggestion scoring
- UI interactions (adding, editing, removing items)

## 📦 Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Browser Support

Voice recognition requires:
- Google Chrome (desktop & Android)
- Microsoft Edge
- Safari 14.1+ (macOS, iOS)
- **Not supported**: Firefox, older browsers

**Note**: Voice recognition requires microphone permission and internet connection.

## 🔒 Privacy

- Voice recognition is processed entirely in your browser using the Web Speech API
- **No voice recordings are stored** anywhere
- Only shopping actions, typed commands, and user preferences are saved
- Data is stored locally in localStorage by default
- When Firebase is configured, data is synced to your personal Firestore account

## 🎨 Customization

### Adding Products

Edit `src/data/productCatalog.ts` to add new products to the catalog.

### Modifying Categories

Edit the category keywords in `src/lib/categorization.ts` to customize how items are categorized.

### Changing Theme

Modify `tailwind.config.js` to customize colors and theme settings.

## 🔮 Future Improvements

- [ ] Integration with real e-commerce APIs (Amazon, Flipkart)
- [ ] Barcode/QR code scanning for quick adds
- [ ] Shared shopping lists with family/friends
- [ ] Price tracking and alerts
- [ ] Recipe-based meal planning
- [ ] Budget tracking and analytics
- [ ] Offline voice recognition
- [ ] Custom voice commands
- [ ] Integration with smart home devices
- [ ] Multi-currency real-time conversion

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

---

Built with ❤️ using React, TypeScript, and Web Speech API
