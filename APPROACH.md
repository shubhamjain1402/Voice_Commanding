# Implementation Approach

ShopVoice is a mobile-first React and TypeScript application with Zustand for state and a repository abstraction over browser localStorage. Voice input uses the Web Speech API with typed-command fallback, visible transcripts, permission errors, and optional spoken confirmations.

A deterministic NLP layer converts English, Hindi (Roman script), and Spanish phrases into structured intents, quantities, units, product attributes, brands, and price limits. Commands are routed to list, search, history, recommendation, or substitute actions. Products are automatically categorized using weighted keyword matching.

Smart suggestions combine stable history-based reorder signals, seasonal data, user preferences, and catalog-linked substitutes. The demo catalog and fixed currency conversions are isolated behind services so live commerce APIs can replace them without changing the UI.

The interface uses responsive, accessible controls, confirmation dialogs, loading states, notifications, and a top-level error boundary. Unit and integration tests cover parser regressions, search, categorization, recommendations, and critical browser flows. GitHub Actions blocks its Pages deployment unless lint, tests, and the production build pass. The same verified static Vite build is configured for public Vercel hosting with immutable asset caching and security headers.
