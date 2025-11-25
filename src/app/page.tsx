'use client';

import { useState, useMemo } from 'react';
import Navigation from '@/components/Navigation';
import GameGrid from '@/components/GameGrid';
import { getAllGames, getFeaturedGames, getAllCategories, searchGames } from '@/lib/games';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allGames = getAllGames();
  const featuredGames = getFeaturedGames();
  const categories = getAllCategories();

  const filteredGames = useMemo(() => {
    let games = allGames;

    // Filter by search query
    if (searchQuery.trim()) {
      games = searchGames(searchQuery);
    }
    // Filter by category
    else if (activeCategory !== 'all') {
      games = allGames.filter((game) => game.category === activeCategory);
    }

    return games;
  }, [allGames, activeCategory, searchQuery]);

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setSearchQuery(''); // Clear search when changing category
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setActiveCategory('all'); // Reset category when searching
    }
  };

  const showFeatured = activeCategory === 'all' && !searchQuery.trim();

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {showFeatured && (
          <section className="mb-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">
                欢迎来到游戏世界
              </h1>
              <p className="text-muted text-lg max-w-2xl mx-auto">
                免费畅玩经典小游戏，无需下载，即点即玩。益智、动作、策略，总有一款适合你！
              </p>
            </div>
          </section>
        )}

        {/* Search Results Title */}
        {searchQuery.trim() && (
          <div className="mb-6">
            <h2 className="text-xl text-white">
              搜索结果: <span className="text-accent">"{searchQuery}"</span>
              <span className="text-muted ml-2">({filteredGames.length} 个游戏)</span>
            </h2>
          </div>
        )}

        {/* Featured Games */}
        {showFeatured && featuredGames.length > 0 && (
          <GameGrid games={featuredGames} title="精选游戏" featured />
        )}

        {/* All Games or Filtered Games */}
        <GameGrid
          games={showFeatured ? allGames : filteredGames}
          title={
            searchQuery.trim()
              ? undefined
              : activeCategory === 'all'
              ? '全部游戏'
              : categories.find((c) => c.id === activeCategory)?.name || '游戏'
          }
          emptyMessage={
            searchQuery.trim()
              ? `没有找到与 "${searchQuery}" 相关的游戏`
              : '该分类暂无游戏'
          }
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted text-sm">
            <p>游戏世界 - 在线小游戏合集</p>
            <p className="mt-2">所有游戏版权归原作者所有</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
