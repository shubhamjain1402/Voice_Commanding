# Architecture Approach

ShopVoice uses a modular, service-oriented architecture with clear separation of concerns.

**Core Architecture:**
- **React 18 + TypeScript + Vite** for fast, type-safe development
- **Zustand** for lightweight, persistent state management
- **Repository Pattern** for storage abstraction (localStorage/Firebase interchangeable)

**Voice-First Design:**
- Web Speech API integration with graceful degradation
- Deterministic NLP parser converts natural language to structured commands
- Modular parser allows future LLM/API enhancement

**Data Flow:**
1. Voice/Text input → Command Parser → Intent + Extracted Data
2. Intent Router → appropriate handler (add/remove/search/update)
3. State Update → UI Re-render + Optional Speech Feedback

**Key Design Decisions:**
- Mock catalog with 65+ products structured for real API replacement
- Category system uses keyword matching with priority scoring
- Suggestions engine combines history, seasonal, and preference signals
- All UI components are reusable and accessible

**Staging Strategy:**
1. Local development with localStorage
2. Firebase integration when configured
3. Firebase Hosting deployment ready

**Testing:**
- Unit tests for parser, search, categorization
- Component tests for critical UI interactions
- All tests use Vitest + React Testing Library
