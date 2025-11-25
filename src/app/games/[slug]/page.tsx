import { notFound } from 'next/navigation';
import Link from 'next/link';
import { HiArrowLeft, HiClock, HiPlay } from 'react-icons/hi';
import { getGameBySlug, getAllGames, getCategoryById, getGamesByCategory } from '@/lib/games';
import GameIframe from '@/components/GameIframe';
import GameCard from '@/components/GameCard';
import type { Metadata } from 'next';

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const games = getAllGames();
  return games.map((game) => ({
    slug: game.id,
  }));
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    return {
      title: '游戏未找到',
    };
  }

  return {
    title: `${game.title} - 游戏世界`,
    description: game.description,
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const category = getCategoryById(game.category);
  const relatedGames = getGamesByCategory(game.category)
    .filter((g) => g.id !== game.id)
    .slice(0, 4);

  const difficultyLabels = {
    easy: '简单',
    medium: '中等',
    hard: '困难',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted hover:text-white transition-colors"
            >
              <HiArrowLeft className="text-xl" />
              <span>返回首页</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Game Player */}
          <div className="lg:col-span-2">
            <GameIframe game={game} />
          </div>

          {/* Game Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{game.title}</h1>
              {category && (
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                  style={{ backgroundColor: `${category.color}20`, color: category.color }}
                >
                  {category.icon} {category.name}
                </span>
              )}
            </div>

            <p className="text-muted">{game.description}</p>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm">
              {game.playCount && (
                <div className="flex items-center gap-1 text-muted">
                  <HiPlay />
                  <span>{game.playCount.toLocaleString()} 次游玩</span>
                </div>
              )}
              {game.difficulty && (
                <div className="flex items-center gap-1 text-muted">
                  <HiClock />
                  <span>难度: {difficultyLabels[game.difficulty]}</span>
                </div>
              )}
            </div>

            {/* Instructions */}
            {game.instructions && (
              <div className="p-4 bg-card rounded-xl border border-white/5">
                <h3 className="font-semibold text-white mb-2">游戏说明</h3>
                <p className="text-muted text-sm">{game.instructions}</p>
              </div>
            )}

            {/* Tags */}
            {game.tags && game.tags.length > 0 && (
              <div>
                <h3 className="font-semibold text-white mb-2">标签</h3>
                <div className="flex flex-wrap gap-2">
                  {game.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-card-hover rounded-full text-sm text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Games */}
        {relatedGames.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-6">相关游戏</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedGames.map((relatedGame, index) => (
                <GameCard key={relatedGame.id} game={relatedGame} size="small" index={index} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted text-sm">
            <p>游戏世界 - 在线小游戏合集</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
