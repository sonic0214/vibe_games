import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '游戏世界 - 在线小游戏合集',
  description: '免费在线玩各种经典小游戏，包括益智、动作、策略等多种类型游戏',
  keywords: '在线游戏, 小游戏, HTML5游戏, 益智游戏, 休闲游戏',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className={`${inter.className} bg-background text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
