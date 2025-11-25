'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiPlay } from 'react-icons/hi';
import { Game } from '@/lib/types';

interface GameCardProps {
  game: Game;
  size?: 'small' | 'medium' | 'large';
  index?: number;
}

export default function GameCard({ game, size = 'medium', index = 0 }: GameCardProps) {
  const sizeClasses = {
    small: 'h-40',
    medium: 'h-52',
    large: 'h-72',
  };

  const difficultyColors = {
    easy: 'bg-green-500/20 text-green-400',
    medium: 'bg-yellow-500/20 text-yellow-400',
    hard: 'bg-red-500/20 text-red-400',
  };

  const difficultyLabels = {
    easy: '简单',
    medium: '中等',
    hard: '困难',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/games/${game.id}`}>
        <div
          className={`group relative ${sizeClasses[size]} rounded-xl overflow-hidden bg-card border border-white/5 hover:border-accent/50 transition-all duration-300 cursor-pointer`}
        >
          {/* Background Image or Gradient */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-accent/20 to-purple-600/20"
            style={
              game.thumbnailUrl
                ? {
                    backgroundImage: `url(${game.thumbnailUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }
                : undefined
            }
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-accent/30">
              <HiPlay className="text-3xl text-white ml-1" />
            </div>
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            {/* Tags */}
            <div className="flex items-center gap-2 mb-2">
              {game.featured && (
                <span className="px-2 py-0.5 text-xs font-medium bg-accent/20 text-accent rounded-full">
                  精选
                </span>
              )}
              {game.difficulty && (
                <span
                  className={`px-2 py-0.5 text-xs font-medium rounded-full ${difficultyColors[game.difficulty]}`}
                >
                  {difficultyLabels[game.difficulty]}
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-accent transition-colors">
              {game.title}
            </h3>

            {/* Description */}
            <p className="text-muted text-sm line-clamp-2">{game.description}</p>

            {/* Play Count */}
            {game.playCount && (
              <div className="flex items-center gap-1 mt-2 text-xs text-muted">
                <HiPlay className="text-sm" />
                <span>{game.playCount.toLocaleString()} 次游玩</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
