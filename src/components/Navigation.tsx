'use client';

import Link from 'next/link';
import { useState } from 'react';
import { HiMenuAlt3, HiX, HiSearch } from 'react-icons/hi';
import { IoGameController } from 'react-icons/io5';
import { GameCategory } from '@/lib/types';

interface NavigationProps {
  categories: GameCategory[];
  activeCategory?: string;
  onCategoryChange?: (categoryId: string) => void;
  onSearch?: (query: string) => void;
}

export default function Navigation({
  categories,
  activeCategory = 'all',
  onCategoryChange,
  onSearch,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white hover:text-accent transition-colors">
            <IoGameController className="text-2xl text-accent" />
            <span className="font-bold text-xl hidden sm:block">游戏世界</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange?.(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-accent text-white'
                    : 'text-muted hover:text-white hover:bg-card-hover'
                }`}
              >
                <span className="mr-1.5">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden sm:flex items-center">
            <div className="relative">
              <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="搜索游戏..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 lg:w-64 pl-10 pr-4 py-2 bg-card border border-white/10 rounded-lg text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
              />
            </div>
          </form>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-muted hover:text-white transition-colors"
          >
            {isMenuOpen ? <HiX className="text-2xl" /> : <HiMenuAlt3 className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-white/10">
          <div className="px-4 py-4 space-y-2">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  placeholder="搜索游戏..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-background border border-white/10 rounded-lg text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </form>

            {/* Mobile Categories */}
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  onCategoryChange?.(category.id);
                  setIsMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg text-left font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-accent text-white'
                    : 'text-muted hover:text-white hover:bg-card-hover'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
