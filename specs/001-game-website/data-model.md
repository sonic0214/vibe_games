# Data Model: Game Website

**Date**: 2025-11-19
**Based on**: Feature specification and Phase 0 research
**Format**: TypeScript interfaces and JSON schemas

## Core Entities

### 1. Game

Represents an individual HTML5 game with its metadata and configuration.

```typescript
interface Game {
  // Basic identification
  id: string;              // Unique identifier (slug-friendly, e.g., "puzzle-adventure")
  title: string;           // Human-readable title (e.g., "Puzzle Adventure")
  description: string;     // Brief description for game cards
  instructions?: string;   // Detailed how-to-play instructions

  // File paths and resources
  gameUrl: string;         // Path to HTML game file (e.g., "/games/puzzle-adventure.html")
  thumbnailUrl?: string;   // Preview image for game cards
  previewUrl?: string;     // Video preview or animated GIF

  // Classification and organization
  category: GameCategory;  // Primary game category
  tags?: string[];         // Additional tags for search/filtering
  difficulty?: 'easy' | 'medium' | 'hard'; // Optional difficulty rating

  // Technical requirements
  minAge?: number;         // Minimum recommended age
  deviceRequirements?: DeviceRequirements; // Platform/feature requirements

  // Metadata and analytics
  featured: boolean;       // Whether to feature on homepage
  playCount?: number;      // Total number of times played
  averageRating?: number;  // User rating (1-5)
  dateAdded: string;       // ISO date string

  // Status and visibility
  status: 'active' | 'disabled' | 'maintenance'; // Game availability
}
```

### 2. GameCategory

Represents game categories for organization and navigation.

```typescript
interface GameCategory {
  id: string;              // Unique identifier (e.g., "puzzle", "action")
  name: string;            // Display name (e.g., "Puzzle Games")
  description?: string;    // Brief category description
  icon?: string;           // Icon name or emoji
  color?: string;          // Theme color for category
  order?: number;          // Display order in navigation
}
```

### 3. DeviceRequirements

Specifies technical requirements for optimal gameplay.

```typescript
interface DeviceRequirements {
  requiresMouse?: boolean;     // Game needs mouse input
  requiresKeyboard?: boolean;  // Game needs keyboard input
  requiresTouch?: boolean;     // Game needs touch input
  requiresGamepad?: boolean;   // Game supports gamepad input
  requiresWebGL?: boolean;     // Game requires WebGL support
  requiresFullscreen?: boolean;// Best experienced in fullscreen
  minScreenSize?: {           // Minimum recommended screen size
    width: number;
    height: number;
  };
  supportedOrientations?: ('portrait' | 'landscape')[];
}
```

### 4. GameSession

Tracks user interactions and gameplay sessions.

```typescript
interface GameSession {
  id: string;              // Unique session identifier
  gameId: string;          // Reference to game played
  startTime: string;       // ISO timestamp when session started
  endTime?: string;        // ISO timestamp when session ended
  duration?: number;       // Session duration in seconds

  // User experience metrics
  deviceType: 'desktop' | 'tablet' | 'mobile';
  browser: string;         // Browser name and version
  completed: boolean;      // Whether user marked game as completed

  // Optional game-specific data
  score?: number;          // Final score if applicable
  achievements?: string[]; // Unlocked achievements
  progress?: Record<string, any>; // Game-specific progress data
}
```

## Data Storage Format

### Game Configuration (JSON)

```json
{
  "games": [
    {
      "id": "puzzle-adventure",
      "title": "Puzzle Adventure",
      "description": "A challenging puzzle game with multiple levels",
      "instructions": "Use arrow keys to move, spacebar to interact with objects",
      "gameUrl": "/games/puzzle-adventure.html",
      "thumbnailUrl": "/games/thumbnails/puzzle-adventure.png",
      "category": "puzzle",
      "tags": ["logic", "adventure", "brain-teaser"],
      "difficulty": "medium",
      "minAge": 8,
      "deviceRequirements": {
        "requiresKeyboard": true,
        "requiresMouse": false,
        "minScreenSize": { "width": 800, "height": 600 }
      },
      "featured": true,
      "playCount": 1247,
      "averageRating": 4.5,
      "dateAdded": "2025-11-19T00:00:00Z",
      "status": "active"
    }
  ],
  "categories": [
    {
      "id": "puzzle",
      "name": "Puzzle Games",
      "description": "Games that challenge your problem-solving skills",
      "icon": "🧩",
      "color": "#3B82F6",
      "order": 1
    },
    {
      "id": "action",
      "name": "Action Games",
      "description": "Fast-paced games requiring quick reflexes",
      "icon": "⚡",
      "color": "#EF4444",
      "order": 2
    }
  ]
}
```

### Session Storage (Local Storage)

```typescript
interface StoredSession {
  currentSession: GameSession | null;
  sessionHistory: GameSession[];
  totalPlayTime: number; // Total seconds across all sessions
  favoriteGames: string[]; // Array of game IDs
  lastPlayedGame?: string; // ID of most recently played game
}
```

## Component Props Interfaces

### GameCard Component

```typescript
interface GameCardProps {
  game: Game;
  size?: 'small' | 'medium' | 'large';  // Card display size
  showPlayCount?: boolean;             // Display play statistics
  showRating?: boolean;                // Display rating stars
  onClick?: (game: Game) => void;      // Click handler
  loading?: boolean;                   // Loading state
}
```

### GameGrid Component

```typescript
interface GameGridProps {
  games: Game[];                       // Games to display
  category?: string;                   // Optional category filter
  columns?: number;                    // Number of grid columns
  loading?: boolean;                   // Loading state
  emptyMessage?: string;              // Message when no games
}
```

### GameIframe Component

```typescript
interface GameIframeProps {
  game: Game;                          // Game to load
  width?: string | number;             // Iframe width
  height?: string | number;            // Iframe height
  onGameLoad?: () => void;             // Load complete callback
  onGameError?: (error: Error) => void; // Error callback
  showLoading?: boolean;               // Show loading state
  allowFullscreen?: boolean;           // Enable fullscreen button
}
```

## Validation Rules

### Game Validation

```typescript
interface GameValidationRules {
  id: {
    required: true;
    pattern: /^[a-z0-9-]+$/; // Alphanumeric with hyphens
    minLength: 3;
    maxLength: 50;
  };
  title: {
    required: true;
    minLength: 1;
    maxLength: 100;
  };
  description: {
    required: true;
    minLength: 10;
    maxLength: 500;
  };
  gameUrl: {
    required: true;
    pattern: /^\/games\/[a-zA-Z0-9-_.]+\.(html|htm)$/;
  };
  category: {
    required: true;
    mustExistIn: 'categories';
  };
  difficulty: {
    enum: ['easy', 'medium', 'hard'];
  };
  averageRating: {
    min: 1;
    max: 5;
  };
}
```

### Category Validation

```typescript
interface CategoryValidationRules {
  id: {
    required: true;
    pattern: /^[a-z0-9-]+$/;
    minLength: 2;
    maxLength: 30;
  };
  name: {
    required: true;
    minLength: 1;
    maxLength: 50;
  };
  order: {
    min: 0;
    type: 'integer';
  };
}
```

## Data Flow Patterns

### 1. Game Loading Flow

```
User visits homepage → Load games.json → Parse games data →
Filter by category/sort → Display in GameGrid components
```

### 2. Game Launch Flow

```
User clicks game card → Create game session → Navigate to game page →
Load game in iframe → Track session duration → Update statistics
```

### 3. Search/Filter Flow

```
User enters search query → Filter games array →
Update GameGrid display → Maintain responsive layout
```

## Performance Considerations

### 1. Data Loading
- Games JSON loaded once at startup
- Category data cached in memory
- Session data persisted in localStorage

### 2. Memory Management
- Game sessions limited to last 100 entries
- Thumbnails lazy-loaded as needed
- Iframe cleanup on page navigation

### 3. Caching Strategy
- Game metadata cached in browser storage
- Thumbnails cached with appropriate headers
- Game files cached long-term

## Security Considerations

### 1. Input Validation
- All user inputs validated against schemas
- Game URLs restricted to /games/ directory
- Session data sanitized before storage

### 2. Content Security
- Game files served from trusted domain
- Iframe sandboxing enforced
- Content Security Policy headers configured

### 3. Data Privacy
- Session data stored locally only
- No personal information collected
- Analytics data anonymized

## Extensibility Points

### 1. Future Features
- User accounts and profiles
- Game ratings and reviews
- Leaderboards and achievements
- Social sharing features

### 2. Admin Features
- Game upload and management
- Analytics dashboard
- User engagement metrics
- A/B testing capabilities

### 3. Platform Expansion
- Mobile app integration
- API endpoints for external access
- Third-party game integration
- Multi-language support