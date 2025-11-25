# Quick Start Guide: Game Website Implementation

**Date**: 2025-11-19
**Scope**: Implementation of Next.js game website with HTML5 game hosting
**Prerequisites**: Node.js 18+, React/Next.js knowledge, HTML5 game files

## 1. Project Setup

### Initialize Next.js Project

```bash
# Create new Next.js project with TypeScript
npx create-next-app@latest vibe-games --typescript --tailwind --eslint --app
cd vibe-games

# Install additional dependencies
npm install react-icons framer-motion
npm install -D @types/node cypress
```

### Configure Tailwind CSS

```bash
# Tailwind is already installed, customize config:
# tailwind.config.js
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
        accent: '#F59E0B',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
```

## 2. Directory Structure

```bash
# Create project structure
mkdir -p src/{components,lib,data,types}
mkdir -p src/components/ui
mkdir -p src/app/games/[slug]
mkdir -p public/{games,assets/images}
mkdir -p tests/{components,pages,e2e}
```

## 3. Data Setup

### Create Game Configuration

```json
// src/data/games.json
{
  "games": [
    {
      "id": "puzzle-master",
      "title": "Puzzle Master",
      "description": "Challenging puzzle game with 50 levels",
      "instructions": "Use arrow keys to move blocks and solve puzzles",
      "gameUrl": "/games/puzzle-master.html",
      "thumbnailUrl": "/assets/images/puzzle-master-thumb.jpg",
      "category": "puzzle",
      "tags": ["logic", "brain", "strategy"],
      "difficulty": "medium",
      "minAge": 8,
      "deviceRequirements": {
        "requiresKeyboard": true,
        "minScreenSize": { "width": 800, "height": 600 }
      },
      "featured": true,
      "playCount": 0,
      "averageRating": 0,
      "dateAdded": "2025-11-19T00:00:00Z",
      "status": "active"
    },
    {
      "id": "space-shooter",
      "title": "Space Shooter",
      "description": "Classic arcade space shooting game",
      "instructions": "Use mouse to move, click to shoot",
      "gameUrl": "/games/space-shooter.html",
      "thumbnailUrl": "/assets/images/space-shooter-thumb.jpg",
      "category": "action",
      "tags": ["arcade", "shooting", "space"],
      "difficulty": "easy",
      "minAge": 6,
      "deviceRequirements": {
        "requiresMouse": true,
        "minScreenSize": { "width": 1024, "height": 768 }
      },
      "featured": false,
      "playCount": 0,
      "averageRating": 0,
      "dateAdded": "2025-11-19T00:00:00Z",
      "status": "active"
    }
  ],
  "categories": [
    {
      "id": "puzzle",
      "name": "Puzzle Games",
      "description": "Challenge your mind with these brain teasers",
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
    },
    {
      "id": "adventure",
      "name": "Adventure Games",
      "description": "Explore new worlds and stories",
      "icon": "🗺️",
      "color": "#10B981",
      "order": 3
    }
  ]
}
```

## 4. Type Definitions

```typescript
// src/types/game.ts
export interface Game {
  id: string;
  title: string;
  description: string;
  instructions?: string;
  gameUrl: string;
  thumbnailUrl?: string;
  previewUrl?: string;
  category: string;
  tags?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
  minAge?: number;
  deviceRequirements?: DeviceRequirements;
  featured: boolean;
  playCount?: number;
  averageRating?: number;
  dateAdded: string;
  status: 'active' | 'disabled' | 'maintenance';
}

export interface GameCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  order?: number;
}

export interface DeviceRequirements {
  requiresMouse?: boolean;
  requiresKeyboard?: boolean;
  requiresTouch?: boolean;
  requiresGamepad?: boolean;
  requiresWebGL?: boolean;
  requiresFullscreen?: boolean;
  minScreenSize?: {
    width: number;
    height: number;
  };
  supportedOrientations?: ('portrait' | 'landscape')[];
}

export interface GameData {
  games: Game[];
  categories: GameCategory[];
}
```

## 5. Core Components

### Game Card Component

```typescript
// src/components/GameCard.tsx
import Image from 'next/image';
import { Game } from '@/types/game';

interface GameCardProps {
  game: Game;
  size?: 'small' | 'medium' | 'large';
  onClick?: (game: Game) => void;
}

export default function GameCard({ game, size = 'medium', onClick }: GameCardProps) {
  const sizeClasses = {
    small: 'w-48 h-32',
    medium: 'w-64 h-48',
    large: 'w-80 h-60',
  };

  return (
    <div
      className={`
        ${sizeClasses[size]}
        bg-white rounded-lg shadow-md overflow-hidden
        cursor-pointer transform transition-transform hover:scale-105
        border border-gray-200
      `}
      onClick={() => onClick?.(game)}
    >
      <div className="relative h-3/5">
        {game.thumbnailUrl ? (
          <Image
            src={game.thumbnailUrl}
            alt={game.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-4xl">🎮</span>
          </div>
        )}
        {game.featured && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-xs px-2 py-1 rounded">
            Featured
          </div>
        )}
      </div>

      <div className="p-3 h-2/5">
        <h3 className="font-bold text-sm mb-1 line-clamp-1">{game.title}</h3>
        <p className="text-xs text-gray-600 line-clamp-2">{game.description}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {game.category}
          </span>
          {game.difficulty && (
            <span className="text-xs text-gray-500">
              {game.difficulty}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
```

### Game Grid Component

```typescript
// src/components/GameGrid.tsx
import GameCard from './GameCard';
import { Game } from '@/types/game';

interface GameGridProps {
  games: Game[];
  columns?: number;
  loading?: boolean;
  onGameClick?: (game: Game) => void;
}

export default function GameGrid({
  games,
  columns = 3,
  loading,
  onGameClick
}: GameGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-300 h-48 rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎮</div>
        <h3 className="text-xl font-semibold mb-2">No games found</h3>
        <p className="text-gray-600">Try adjusting your search or browse all categories</p>
      </div>
    );
  }

  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns as keyof typeof gridCols]} gap-6`}>
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          onClick={onGameClick}
        />
      ))}
    </div>
  );
}
```

### Game Iframe Component

```typescript
// src/components/GameIframe.tsx
import { useState, useEffect } from 'react';
import { Game } from '@/types/game';

interface GameIframeProps {
  game: Game;
  width?: string | number;
  height?: string | number;
}

export default function GameIframe({
  game,
  width = '100%',
  height = '600px'
}: GameIframeProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleLoad = () => {
    setLoading(false);
    setError(null);
  };

  const handleError = () => {
    setLoading(false);
    setError('Failed to load game');
  };

  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-2xl font-bold">{game.title}</h2>
        <p className="text-gray-600">{game.description}</p>
        {game.instructions && (
          <div className="mt-2 p-3 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-sm">How to Play:</h4>
            <p className="text-sm">{game.instructions}</p>
          </div>
        )}
      </div>

      <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ width, height }}>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-10">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-white">Loading game...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-10">
            <div className="text-center">
              <div className="text-6xl mb-4">⚠️</div>
              <p className="text-red-400 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        <iframe
          src={game.gameUrl}
          title={game.title}
          width={width}
          height={height}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms"
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
        />
      </div>
    </div>
  );
}
```

## 6. Pages Implementation

### Homepage

```typescript
// src/app/page.tsx
import { GameData } from '@/types/game';
import GameGrid from '@/components/GameGrid';
import Navigation from '@/components/Navigation';

async function getGameData(): Promise<GameData> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/data/games.json`);
  if (!response.ok) {
    throw new Error('Failed to load game data');
  }
  return response.json();
}

export default async function HomePage() {
  let gameData: GameData;

  try {
    gameData = await getGameData();
  } catch (error) {
    console.error('Error loading game data:', error);
    gameData = { games: [], categories: [] };
  }

  const activeGames = gameData.games.filter(game => game.status === 'active');
  const featuredGames = activeGames.filter(game => game.featured);
  const recentGames = activeGames
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, 12);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation categories={gameData.categories} />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎮 Vibe Games
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Play amazing HTML5 games directly in your browser
          </p>
        </section>

        {/* Featured Games */}
        {featuredGames.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Featured Games</h2>
            <GameGrid
              games={featuredGames}
              onGameClick={(game) => window.location.href = `/games/${game.id}`}
            />
          </section>
        )}

        {/* Recent Games */}
        {recentGames.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">All Games</h2>
            <GameGrid
              games={recentGames}
              onGameClick={(game) => window.location.href = `/games/${game.id}`}
            />
          </section>
        )}
      </main>
    </div>
  );
}
```

### Game Detail Page

```typescript
// src/app/games/[slug]/page.tsx
import { notFound } from 'next/navigation';
import GameIframe from '@/components/GameIframe';
import { GameData, Game } from '@/types/game';

async function getGameData(): Promise<GameData> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/data/games.json`);
  if (!response.ok) {
    throw new Error('Failed to load game data');
  }
  return response.json();
}

async function getGame(slug: string): Promise<Game | null> {
  const gameData = await getGameData();
  return gameData.games.find(game => game.id === slug && game.status === 'active') || null;
}

export default async function GamePage({ params }: { params: { slug: string } }) {
  const game = await getGame(params.slug);

  if (!game) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-8">
        <GameIframe game={game} />

        <div className="mt-8 text-center">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ← Back to Games
          </a>
        </div>
      </main>
    </div>
  );
}
```

## 7. Navigation Component

```typescript
// src/components/Navigation.tsx
import Link from 'next/link';
import { GameCategory } from '@/types/game';

interface NavigationProps {
  categories: GameCategory[];
}

export default function Navigation({ categories }: NavigationProps) {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🎮</span>
            <span className="font-bold text-xl">Vibe Games</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>

            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/?category=${category.id}`}
                className="text-gray-700 hover:text-blue-600 flex items-center space-x-1"
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
```

## 8. Development Server

```bash
# Start development server
npm run dev

# Open http://localhost:3000
```

## 9. Adding Your HTML Games

1. **Place HTML game files** in `public/games/` directory:
   ```
   public/games/
   ├── puzzle-master.html
   ├── space-shooter.html
   └── assets/
       ├── images/
       └── sounds/
   ```

2. **Add game metadata** to `src/data/games.json`:
   ```json
   {
     "id": "your-game",
     "title": "Your Game Title",
     "description": "Brief description",
     "gameUrl": "/games/your-game.html",
     "category": "puzzle",
     "featured": false,
     "status": "active"
   }
   ```

3. **Add game thumbnail** (optional):
   ```
   public/assets/images/your-game-thumb.jpg
   ```

## 10. Testing

```bash
# Run tests
npm test

# Run E2E tests
npm run cypress:open
```

## 11. Build and Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (recommended)
vercel

# Or deploy to any static host
npm run export
```

## Common Issues and Solutions

### Games Not Loading
- Check if HTML file paths are correct
- Verify game files are in `public/games/` directory
- Ensure no JavaScript errors in game files

### CORS Issues
- Games should use relative paths for assets
- Avoid external CDN calls that might be blocked

### Performance Issues
- Optimize game file sizes
- Use lazy loading for heavy games
- Implement proper caching headers

---

**Next Steps**:
1. Add your HTML games to the project
2. Customize categories and styling
3. Implement search functionality (if needed)
4. Add analytics and user tracking
5. Set up CI/CD for deployment

**Support**: Refer to component contracts and data models for detailed specifications