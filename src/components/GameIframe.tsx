'use client';

import { useState, useEffect, useCallback } from 'react';
import { HiArrowsExpand, HiX, HiRefresh } from 'react-icons/hi';
import { IoGameController } from 'react-icons/io5';
import { Game } from '@/lib/types';

interface GameIframeProps {
  game: Game;
}

export default function GameIframe({ game }: GameIframeProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const toggleFullscreen = useCallback(async () => {
    const container = document.getElementById('game-container');
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    setHasError(false);
    const iframe = document.getElementById('game-iframe') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = game.gameUrl;
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  return (
    <div
      id="game-container"
      className={`relative bg-black rounded-xl overflow-hidden ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none' : 'aspect-video'
      }`}
    >
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-card z-10">
          <IoGameController className="text-6xl text-accent animate-pulse mb-4" />
          <p className="text-white text-lg">正在加载游戏...</p>
        </div>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-card z-10">
          <HiX className="text-6xl text-red-500 mb-4" />
          <p className="text-white text-lg mb-2">游戏加载失败</p>
          <p className="text-muted text-sm mb-4">可能是网络问题或游戏暂时不可用</p>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover rounded-lg text-white transition-colors"
          >
            <HiRefresh />
            重新加载
          </button>
        </div>
      )}

      {/* Game Iframe */}
      <iframe
        id="game-iframe"
        src={game.gameUrl}
        className="w-full h-full border-0"
        onLoad={handleLoad}
        onError={handleError}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
      />

      {/* Controls */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
        <button
          onClick={handleRefresh}
          className="p-2 bg-black/70 hover:bg-black rounded-lg text-white transition-colors"
          title="刷新游戏"
        >
          <HiRefresh className="text-xl" />
        </button>
        <button
          onClick={toggleFullscreen}
          className="p-2 bg-black/70 hover:bg-black rounded-lg text-white transition-colors"
          title={isFullscreen ? '退出全屏' : '全屏模式'}
        >
          {isFullscreen ? (
            <HiX className="text-xl" />
          ) : (
            <HiArrowsExpand className="text-xl" />
          )}
        </button>
      </div>
    </div>
  );
}
