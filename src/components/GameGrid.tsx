'use client';

import { Game } from '@/lib/types';
import GameCard from './GameCard';

interface GameGridProps {
  games: Game[];
  title?: string;
  featured?: boolean;
  emptyMessage?: string;
}

export default function GameGrid({
  games,
  title,
  featured = false,
  emptyMessage = '暂无游戏',
}: GameGridProps) {
  if (games.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <section className="py-8">
      {title && (
        <h2 className="text-2xl font-bold text-white mb-6">
          {title}
        </h2>
      )}

      <div
        className={`grid gap-4 ${
          featured
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
        }`}
      >
        {games.map((game, index) => (
          <GameCard
            key={game.id}
            game={game}
            size={featured ? 'large' : 'medium'}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
