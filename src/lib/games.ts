import { Game, GameCategory, GamesData } from './types';
import gamesData from '@/data/games.json';

const data = gamesData as GamesData;

// 获取所有游戏
export function getAllGames(): Game[] {
  return data.games.filter(game => game.status === 'active');
}

// 获取精选游戏
export function getFeaturedGames(): Game[] {
  return getAllGames().filter(game => game.featured);
}

// 按分类获取游戏
export function getGamesByCategory(categoryId: string): Game[] {
  return getAllGames().filter(game => game.category === categoryId);
}

// 获取单个游戏
export function getGameBySlug(slug: string): Game | undefined {
  return data.games.find(game => game.id === slug);
}

// 获取所有分类
export function getAllCategories(): GameCategory[] {
  return data.categories.sort((a, b) => a.order - b.order);
}

// 搜索游戏
export function searchGames(query: string): Game[] {
  const lowerQuery = query.toLowerCase();
  return getAllGames().filter(game =>
    game.title.toLowerCase().includes(lowerQuery) ||
    game.description.toLowerCase().includes(lowerQuery) ||
    game.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// 获取分类信息
export function getCategoryById(categoryId: string): GameCategory | undefined {
  return data.categories.find(cat => cat.id === categoryId);
}
