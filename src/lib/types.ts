// 游戏类型定义
export interface Game {
  id: string;
  title: string;
  description: string;
  instructions?: string;
  gameUrl: string;
  thumbnailUrl?: string;
  category: string;
  tags?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
  featured: boolean;
  playCount?: number;
  dateAdded: string;
  status: 'active' | 'disabled' | 'maintenance';
  type: 'local' | 'external';
}

export interface GameCategory {
  id: string;
  name: string;
  description?: string;
  icon: string;
  color: string;
  order: number;
}

export interface GamesData {
  games: Game[];
  categories: GameCategory[];
}
