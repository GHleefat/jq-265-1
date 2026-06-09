## 1. 架构设计

```mermaid
graph TD
    A["浏览器层"] --> B["React 应用层"]
    B --> C["打字机核心模块"]
    B --> D["音效控制模块"]
    B --> E["UI 渲染模块"]
    C --> C1["状态管理 (输入内容/光标位置/色带颜色)"]
    C --> C2["纸张逻辑 (换行/换页/行计数)"]
    D --> D1["Web Audio API 合成音效"]
    D --> D2["音效调度器"]
    E --> E1["纸张组件"]
    E --> E1["字符组件 (含键入动画)"]
    E --> E1["色带切换器组件"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript + Vite
- **样式方案**：TailwindCSS@3 + CSS 自定义动画
- **状态管理**：React useState/useReducer（轻量状态，无需额外库）
- **音效方案**：Web Audio API 实时合成打字机音效（无需加载音频文件）
- **字体方案**：Google Fonts - "Special Elite"（打字机风格字体）
- **初始化工具**：Vite (npm create vite@latest)

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 打字机模拟器主界面 |

## 4. 核心模块设计

### 4.1 打字机状态类型定义

```typescript
interface TypewriterState {
  pages: Page[];
  currentPageIndex: number;
  currentLine: number;
  currentColumn: number;
  ribbonColor: 'black' | 'red';
  isShaking: boolean;
}

interface Page {
  lines: Line[];
}

interface Line {
  characters: Character[];
}

interface Character {
  value: string;
  color: 'black' | 'red';
  timestamp: number;
}
```

### 4.2 音效模块设计

使用 Web Audio API 合成四种核心音效：
- **按键敲击声**：方波/噪声短脉冲 + 快速衰减包络，频率随机微调
- **换行声**：白噪声扫频 + 低频咔哒声
- **卷纸声**：棕噪声持续 300ms + 带通滤波
- **换页声**：粉噪声渐强渐弱 + 高通滤波

### 4.3 页面参数

- 每行最大字符数：65（等宽字体）
- 每页最大行数：55
- 纸张比例：A4（约 1:1.414）
