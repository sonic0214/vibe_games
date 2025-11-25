# 组件接口合约

**日期**: 2025-11-19
**目的**: 为游戏网站中的React组件定义合约

## 核心组件接口

### 1. GameCard组件

```typescript
// GameCard.tsx
interface GameCardProps {
  // 必需属性
  game: Game;

  // 可选显示选项
  size?: 'small' | 'medium' | 'large';
  showPlayCount?: boolean;
  showRating?: boolean;
  showCategory?: boolean;

  // 事件处理器
  onClick?: (game: Game) => void;
  onPlay?: (game: Game) => void;
  onFavorite?: (gameId: string) => void;

  // 状态和样式
  loading?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

interface GameCardState {
  imageLoaded: boolean;
  isHovered: boolean;
  isFavorite: boolean;
  rating: number;
}
```

**合约规则**:
- GameCard必须优雅处理缺失的缩略图
- 必须在缩略图加载时显示加载状态
- 必须支持键盘访问
- 必须清晰显示游戏标题和描述
- 必须在视觉上指示特色游戏

### 2. GameGrid组件

```typescript
// GameGrid.tsx
interface GameGridProps {
  games: Game[];

  // 布局选项
  columns?: number;
  gap?: 'small' | 'medium' | 'large';
  cardSize?: 'small' | 'medium' | 'large';

  // 筛选和排序
  category?: string;
  sortBy?: 'title' | 'dateAdded' | 'playCount' | 'rating';
  sortOrder?: 'asc' | 'desc';
  featured?: boolean;

  // 状态和加载
  loading?: boolean;
  error?: string;
  emptyMessage?: string;

  // 事件处理器
  onGameClick?: (game: Game) => void;
  onGamePlay?: (game: Game) => void;

  // 样式
  className?: string;
  style?: React.CSSProperties;
}
```

**合约规则**:
- 必须用适当消息处理空游戏数组
- 必须支持响应式布局（自动调整列）
- 必须保持一致的卡片间距
- 必须支持大型列表的无限滚动或分页
- 必须在不出现布局变化的情况下处理加载状态

### 3. GameIframe组件

```typescript
// GameIframe.tsx
interface GameIframeProps {
  game: Game;

  // 尺寸和布局
  width?: string | number;
  height?: string | number;
  aspectRatio?: { width: number; height: number };
  responsive?: boolean;

  // 加载和错误处理
  showLoading?: boolean;
  loadingComponent?: React.ReactNode;
  errorComponent?: React.ReactNode;

  // 事件处理器
  onGameLoad?: () => void;
  onGameError?: (error: Error) => void;
  onGameUnload?: () => void;
  onFullscreenToggle?: (isFullscreen: boolean) => void;

  // 安全和权限
  sandbox?: string; // 默认: "allow-scripts allow-same-origin allow-forms"
  referrerPolicy?: string;

  // 功能
  allowFullscreen?: boolean;
  showControls?: boolean;
  autoStart?: boolean;

  // 样式
  className?: string;
  style?: React.CSSProperties;
}

interface GameIframeState {
  loading: boolean;
  error: Error | null;
  isFullscreen: boolean;
  gameStarted: boolean;
}
```

**合约规则**:
- 必须在加载前清理和验证游戏URL
- 必须实施适当的错误边界
- 必须支持iframe和直接嵌入模式
- 必须处理保持宽高比的响应式设计
- 必须在游戏加载期间提供加载指示器
- 必须支持全屏功能
- 必须在组件卸载时实施适当的清理

### 4. Navigation组件

```typescript
// Navigation.tsx
interface NavigationProps {
  // 导航结构
  categories: GameCategory[];
  currentCategory?: string;

  // 搜索功能
  showSearch?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;

  // 导航项
  additionalLinks?: Array<{
    title: string;
    href: string;
    external?: boolean;
  }>;

  // 状态和样式
  sticky?: boolean;
  mobileMenuBreakpoint?: number;
  className?: string;
  style?: React.CSSProperties;

  // 事件处理器
  onCategoryChange?: (categoryId: string) => void;
  onMobileMenuToggle?: (isOpen: boolean) => void;
}
```

**合约规则**:
- 必须是带有移动友好菜单的响应式
- 必须突出显示当前活动类别
- 必须支持键盘导航
- 必须为交互提供清晰的视觉反馈
- 必须是可访问的，具有适当的ARIA标签
- 必须以适当的布局处理大型类别列表

### 5. SearchBar组件

```typescript
// SearchBar.tsx
interface SearchBarProps {
  // 搜索配置
  placeholder?: string;
  debounceMs?: number;
  minQueryLength?: number;

  // 建议和自动完成
  showSuggestions?: boolean;
  maxSuggestions?: number;
  suggestionFormatter?: (game: Game) => string;

  // 状态和事件
  value?: string;
  loading?: boolean;
  onChange?: (query: string) => void;
  onSearch?: (query: string) => void;
  onSelect?: (game: Game) => void;
  onClear?: () => void;

  // 样式
  size?: 'small' | 'medium' | 'large';
  className?: string;
  style?: React.CSSProperties;
}
```

**合约规则**:
- 必须实施防抖搜索以避免过度筛选
- 必须优雅地处理空结果
- 必须为建议提供键盘导航
- 必须提供清除搜索功能
- 必须在搜索期间显示加载状态
- 必须支持即时搜索和手动搜索触发

### 6. GameSessionProvider组件

```typescript
// GameSessionProvider.tsx
interface GameSessionProviderProps {
  children: React.ReactNode;

  // 配置
  storageKey?: string; // 默认: "game_sessions"
  maxHistoryItems?: number; // 默认: 100

  // 自动保存设置
  autoSave?: boolean;
  saveInterval?: number; // 毫秒
}

interface GameSessionContextValue {
  // 当前状态
  state: GameSessionState;

  // 会话管理
  startSession: (gameId: string) => void;
  endSession: (data?: EndSessionData) => void;
  pauseSession: () => void;
  resumeSession: () => void;

  // 数据访问
  getSessionHistory: (limit?: number) => GameSession[];
  getTotalPlayTime: () => number;
  getGameStats: (gameId: string) => GameStats;

  // 收藏和偏好
  toggleFavorite: (gameId: string) => void;
  getFavorites: () => string[];
  setLastPlayed: (gameId: string) => void;
  getLastPlayed: () => string | null;

  // 数据管理
  clearHistory: () => void;
  exportData: () => string; // JSON字符串
  importData: (data: string) => void;
}

interface EndSessionData {
  score?: number;
  achievements?: string[];
  completed?: boolean;
  customData?: Record<string, any>;
}
```

**合约规则**:
- 必将会话数据持久化到localStorage
- 必须处理存储配额超出错误
- 必须提供数据导出/导入功能
- 必须在合理限制内维护会话历史
- 必须适当处理并发会话
- 必须提供实时会话统计

## 数据流合约

### 1. 游戏加载合约

```
主页加载请求:
├── 从/data/games.json加载games.json
├── 解析和验证游戏数据
├── 按状态筛选: 'active'
├── 按特色标志和dateAdded排序
└── 将验证后的数据传递给GameGrid

错误处理:
├── 网络错误 → 显示重试选项
├── 解析错误 → 显示通用游戏列表
└── 验证错误 → 记录并跳过无效游戏
```

### 2. 游戏启动合约

```
游戏点击事件:
├── 验证游戏状态
├── 创建新游戏会话
├── 导航到游戏页面
├── 使用游戏数据加载GameIframe
└── 跟踪分析事件

错误恢复:
├── 游戏未找到 → 重定向到主页
├── 游戏禁用 → 显示维护消息
└── 游戏加载错误 → 显示错误和重试选项
```

### 3. 搜索合约

```
搜索输入:
├── 防抖用户输入（300ms）
├── 筛选游戏数组
│   ├── 在标题、描述、标签中搜索
│   ├── 如果选择了类别则按类别筛选
│   └── 按相关性排序
├── 使用结果更新GameGrid
└── 使用搜索参数更新URL

性能要求:
├── 对于1000个游戏，搜索响应 < 50ms
├── 搜索期间无UI阻塞
└── 优雅处理空结果
```

## 性能合约

### 1. 加载性能

```typescript
interface PerformanceMetrics {
  // 主页指标
  homepageLoadTime: number;      // < 2000ms目标
  gamesDataLoadTime: number;     // < 500ms目标
  firstContentfulPaint: number;  // < 1500ms目标

  // 游戏加载指标
  gamePageLoadTime: number;      // < 3000ms目标
  iframeLoadTime: number;        // < 5000ms目标
  gameStartTime: number;         // < 7000ms目标

  // 交互指标
  searchResponseTime: number;    // < 50ms目标
  navigationTime: number;        // < 100ms目标
}
```

### 2. 内存合约

```typescript
interface MemoryLimits {
  // 组件内存使用
  maxGameGridItems: number;      // 分页前50个项目
  maxSearchHistory: number;      // 100个搜索词
  maxSessionHistory: number;     // 100个游戏会话

  // 资源缓存
  thumbnailCacheSize: number;    // 最大50MB
  gameAssetCacheSize: number;    // 最大200MB
}
```

## 测试合约

### 1. 组件测试要求

```typescript
interface TestingContract {
  // 单元测试
  componentRenders: boolean;
  propsHandled: boolean;
  stateUpdates: boolean;
  eventsTriggered: boolean;

  // 集成测试
  dataFlowWorks: boolean;
  errorHandlingWorks: boolean;
  performanceAcceptable: boolean;

  // 可访问性测试
  keyboardNavigation: boolean;
  screenReaderSupport: boolean;
  colorContrast: boolean;
  focusManagement: boolean;

  // 跨浏览器测试
  modernBrowsers: boolean;
  mobileBrowsers: boolean;
  edgeCasesHandled: boolean;
}
```

### 2. E2E测试场景

```typescript
interface E2ETestScenarios {
  // 用户旅程
  viewHomepage: () => boolean;
  browseGamesByCategory: () => boolean;
  searchForGame: () => boolean;
  launchAndPlayGame: () => boolean;

  // 错误场景
  handleBrokenGame: () => boolean;
  handleNetworkError: () => boolean;
  handleEmptyResults: () => boolean;

  // 性能场景
  loadWithManyGames: () => boolean;
  searchWithManyGames: () => boolean;
  concurrentUsers: () => boolean;
}
```

## 安全合约

### 1. 内容安全

```typescript
interface SecurityContract {
  // 游戏内容隔离
  iframeSandboxing: boolean;
  urlValidation: boolean;
  contentSanitization: boolean;

  // 数据保护
  localStorageEncryption: boolean;
  sessionDataSanitization: boolean;
  privacyCompliance: boolean;

  // 跨站点保护
  csrfTokens: boolean;          // 如果添加表单
  xssPrevention: boolean;
  clickjackingProtection: boolean;
}
```

### 2. 输入验证

```typescript
interface ValidationContract {
  // URL验证
  gameUrlPattern: RegExp;
  imageUrlPattern: RegExp;

  // 数据验证
  gameIdLength: { min: number; max: number };
  titleLength: { min: number; max: number };
  ratingRange: { min: number; max: number };

  // 输入清理
  htmlSanitization: boolean;
  sqlInjectionProtection: boolean;
}
```

---

**合约状态**: 完整并准备实施
**实施说明**: 所有组件必须遵循这些合约以确保一致性和可靠性
**测试要求**: 每个组件必须有相应的测试来验证合约合规性