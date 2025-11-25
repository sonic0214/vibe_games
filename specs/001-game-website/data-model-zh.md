# 数据模型：游戏网站

**日期**: 2025-11-19
**基于**: 功能规格和阶段0研究
**格式**: TypeScript接口和JSON模式

## 核心实体

### 1. 游戏（Game）

代表单个HTML5游戏及其元数据和配置。

```typescript
interface Game {
  // 基本识别
  id: string;              // 唯一标识符（对URL友好，例如"puzzle-adventure"）
  title: string;           // 人类可读的标题（例如"拼图冒险"）
  description: string;     // 游戏卡片的简要描述
  instructions?: string;   // 详细的如何玩说明

  // 文件路径和资源
  gameUrl: string;         // HTML游戏文件的路径（例如"/games/puzzle-adventure.html"）
  thumbnailUrl?: string;   // 游戏卡片的预览图像
  previewUrl?: string;     // 视频预览或动画GIF

  // 分类和组织
  category: GameCategory;  // 主要游戏类别
  tags?: string[];         // 用于搜索/筛选的额外标签
  difficulty?: 'easy' | 'medium' | 'hard'; // 可选难度评级

  // 技术要求
  minAge?: number;         // 最低推荐年龄
  deviceRequirements?: DeviceRequirements; // 平台/功能要求

  // 元数据和分析
  featured: boolean;       // 是否在主页上展示
  playCount?: number;      // 总游戏次数
  averageRating?: number;  // 用户评分（1-5）
  dateAdded: string;       // ISO日期字符串

  // 状态和可见性
  status: 'active' | 'disabled' | 'maintenance'; // 游戏可用性
}
```

### 2. 游戏类别（GameCategory）

代表用于组织和导航的游戏类别。

```typescript
interface GameCategory {
  id: string;              // 唯一标识符（例如"puzzle", "action"）
  name: string;            // 显示名称（例如"拼图游戏"）
  description?: string;    // 简要类别描述
  icon?: string;           // 图标名称或表情符号
  color?: string;          // 类别的主题颜色
  order?: number;          // 导航中的显示顺序
}
```

### 3. 设备要求（DeviceRequirements）

指定最佳游戏体验的技术要求。

```typescript
interface DeviceRequirements {
  requiresMouse?: boolean;     // 游戏需要鼠标输入
  requiresKeyboard?: boolean;  // 游戏需要键盘输入
  requiresTouch?: boolean;     // 游戏需要触控输入
  requiresGamepad?: boolean;   // 游戏支持手柄输入
  requiresWebGL?: boolean;     // 游戏需要WebGL支持
  requiresFullscreen?: boolean;// 全屏体验最佳
  minScreenSize?: {           // 最小推荐屏幕尺寸
    width: number;
    height: number;
  };
  supportedOrientations?: ('portrait' | 'landscape')[];
}
```

### 4. 游戏会话（GameSession）

跟踪用户交互和游戏会话。

```typescript
interface GameSession {
  id: string;              // 唯一会话标识符
  gameId: string;          // 对玩游戏的引用
  startTime: string;       // 会话开始的ISO时间戳
  endTime?: string;        // 会话结束的ISO时间戳
  duration?: number;       // 以秒为单位的会话持续时间

  // 用户体验指标
  deviceType: 'desktop' | 'tablet' | 'mobile';
  browser: string;         // 浏览器名称和版本
  completed: boolean;      // 用户是否标记游戏为已完成

  // 可选的游戏特定数据
  score?: number;          // 适用时的最终得分
  achievements?: string[]; // 解锁的成就
  progress?: Record<string, any>; // 游戏特定进度数据
}
```

## 数据存储格式

### 游戏配置（JSON）

```json
{
  "games": [
    {
      "id": "puzzle-adventure",
      "title": "拼图冒险",
      "description": "具有多个关卡的挑战性拼图游戏",
      "instructions": "使用方向键移动，空格键与对象交互",
      "gameUrl": "/games/puzzle-adventure.html",
      "thumbnailUrl": "/games/thumbnails/puzzle-adventure.png",
      "category": "puzzle",
      "tags": ["logic", "adventure", "brain-teaser"],
      "difficulty": "medium",
      "minAge": 8,
      "deviceRequirements": {
        "requiresKeyboard": true,
        "requiresMouse": false,
        "minScreenSize": { "width": 800, "height": 600 }
      },
      "featured": true,
      "playCount": 1247,
      "averageRating": 4.5,
      "dateAdded": "2025-11-19T00:00:00Z",
      "status": "active"
    }
  ],
  "categories": [
    {
      "id": "puzzle",
      "name": "拼图游戏",
      "description": "挑战你解决问题技能的游戏",
      "icon": "🧩",
      "color": "#3B82F6",
      "order": 1
    },
    {
      "id": "action",
      "name": "动作游戏",
      "description": "需要快速反应的快节奏游戏",
      "icon": "⚡",
      "color": "#EF4444",
      "order": 2
    }
  ]
}
```

### 会话存储（本地存储）

```typescript
interface StoredSession {
  currentSession: GameSession | null;
  sessionHistory: GameSession[];
  totalPlayTime: number; // 所有会话的总秒数
  favoriteGames: string[]; // 游戏ID数组
  lastPlayedGame?: string; // 最近玩的游戏ID
}
```

## 组件Props接口

### GameCard组件

```typescript
interface GameCardProps {
  game: Game;
  size?: 'small' | 'medium' | 'large';  // 卡片显示大小
  showPlayCount?: boolean;             // 显示游戏统计
  showRating?: boolean;                // 显示评分星级
  onClick?: (game: Game) => void;      // 点击处理器
  loading?: boolean;                   // 加载状态
}
```

### GameGrid组件

```typescript
interface GameGridProps {
  games: Game[];                       // 要显示的游戏
  category?: string;                   // 可选类别筛选
  columns?: number;                    // 网格列数
  loading?: boolean;                   // 加载状态
  emptyMessage?: string;              // 无游戏时的消息
}
```

### GameIframe组件

```typescript
interface GameIframeProps {
  game: Game;                          // 要加载的游戏
  width?: string | number;             // iframe宽度
  height?: string | number;            // iframe高度
  onGameLoad?: () => void;             // 加载完成回调
  onGameError?: (error: Error) => void; // 错误回调
  showLoading?: boolean;               // 显示加载状态
  allowFullscreen?: boolean;           // 启用全屏按钮
}
```

## 验证规则

### 游戏验证

```typescript
interface GameValidationRules {
  id: {
    required: true;
    pattern: /^[a-z0-9-]+$/; // 字母数字连字符
    minLength: 3;
    maxLength: 50;
  };
  title: {
    required: true;
    minLength: 1;
    maxLength: 100;
  };
  description: {
    required: true;
    minLength: 10;
    maxLength: 500;
  };
  gameUrl: {
    required: true;
    pattern: /^\/games\/[a-zA-Z0-9-_.]+\.(html|htm)$/;
  };
  category: {
    required: true;
    mustExistIn: 'categories';
  };
  difficulty: {
    enum: ['easy', 'medium', 'hard'];
  };
  averageRating: {
    min: 1;
    max: 5;
  };
}
```

### 类别验证

```typescript
interface CategoryValidationRules {
  id: {
    required: true;
    pattern: /^[a-z0-9-]+$/;
    minLength: 2;
    maxLength: 30;
  };
  name: {
    required: true;
    minLength: 1;
    maxLength: 50;
  };
  order: {
    min: 0;
    type: 'integer';
  };
}
```

## 数据流模式

### 1. 游戏加载流程

```
用户访问主页 → 加载games.json → 解析游戏数据 →
按类别/排序筛选 → 在GameGrid组件中显示
```

### 2. 游戏启动流程

```
用户点击游戏卡片 → 创建游戏会话 → 导航到游戏页面 →
在iframe中加载游戏 → 跟踪会话持续时间 → 更新统计
```

### 3. 搜索/筛选流程

```
用户输入搜索查询 → 筛选游戏数组 →
更新GameGrid显示 → 保持响应式布局
```

## 性能考虑

### 1. 数据加载
- 游戏JSON在启动时加载一次
- 类别数据缓存在内存中
- 会话数据持久化在localStorage

### 2. 内存管理
- 游戏会话限制为最近100个条目
- 缩略图按需懒加载
- 页面导航时iframe清理

### 3. 缓存策略
- 游戏元数据缓存在浏览器存储中
- 缩略图使用适当的头缓存
- 游戏文件长期缓存

## 安全考虑

### 1. 输入验证
- 所有用户输入根据模式验证
- 游戏URL限制为/games/目录
- 存储前清理会话数据

### 2. 内容安全
- 游戏文件从受信任域提供
- 强制执行iframe沙盒化
- 配置内容安全策略头

### 3. 数据隐私
- 会话数据仅本地存储
- 不收集个人信息
- 分析数据匿名化

## 扩展点

### 1. 未来功能
- 用户帐户和个人资料
- 游戏评分和评论
- 排行榜和成就
- 社交分享功能

### 2. 管理功能
- 游戏上传和管理
- 分析仪表板
- 用户参与度指标
- A/B测试功能

### 3. 平台扩展
- 移动应用集成
- 外部访问的API端点
- 第三方游戏集成
- 多语言支持