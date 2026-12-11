/**
 * 功能色彩映射系統
 *
 * 為不同功能模塊分配專屬色彩，確保視覺一致性
 *
 * @example
 * ```tsx
 * import { FEATURE_COLORS } from '@/lib/constants/colors';
 *
 * <div className={FEATURE_COLORS.vocabulary.gradient}>
 *   單字庫
 * </div>
 * ```
 */

/**
 * 功能模塊色彩配置
 */
export const FEATURE_COLORS = {
  /** 單字庫 - 藍色系 */
  vocabulary: {
    gradient: 'from-blue-500 to-blue-600',
    gradientHover: 'from-blue-600 to-blue-700',
    solid: 'bg-blue-500',
    solidHover: 'bg-blue-600',
    text: 'text-blue-600',
    textDark: 'dark:text-blue-400',
    icon: 'text-blue-500',
    border: 'border-blue-500',
    ring: 'ring-blue-500',
  },

  /** 智能複習 - 紫色系 */
  study: {
    gradient: 'from-purple-500 to-purple-600',
    gradientHover: 'from-purple-600 to-purple-700',
    solid: 'bg-purple-500',
    solidHover: 'bg-purple-600',
    text: 'text-purple-600',
    textDark: 'dark:text-purple-400',
    icon: 'text-purple-500',
    border: 'border-purple-500',
    ring: 'ring-purple-500',
  },

  /** 快速新增 - 綠色系 */
  addWord: {
    gradient: 'from-green-500 to-green-600',
    gradientHover: 'from-green-600 to-green-700',
    solid: 'bg-green-500',
    solidHover: 'bg-green-600',
    text: 'text-green-600',
    textDark: 'dark:text-green-400',
    icon: 'text-green-500',
    border: 'border-green-500',
    ring: 'ring-green-500',
  },

  /** AI 解析 - 粉色系 */
  aiAnalysis: {
    gradient: 'from-pink-500 to-pink-600',
    gradientHover: 'from-pink-600 to-pink-700',
    solid: 'bg-pink-500',
    solidHover: 'bg-pink-600',
    text: 'text-pink-600',
    textDark: 'dark:text-pink-400',
    icon: 'text-pink-500',
    border: 'border-pink-500',
    ring: 'ring-pink-500',
  },

  /** 我的收藏 - 琥珀色系 */
  bookmarks: {
    gradient: 'from-amber-500 to-amber-600',
    gradientHover: 'from-amber-600 to-amber-700',
    solid: 'bg-amber-500',
    solidHover: 'bg-amber-600',
    text: 'text-amber-600',
    textDark: 'dark:text-amber-400',
    icon: 'text-amber-500',
    border: 'border-amber-500',
    ring: 'ring-amber-500',
  },

  /** 個人設定 - 靛藍色系 */
  settings: {
    gradient: 'from-indigo-500 to-indigo-600',
    gradientHover: 'from-indigo-600 to-indigo-700',
    solid: 'bg-indigo-500',
    solidHover: 'bg-indigo-600',
    text: 'text-indigo-600',
    textDark: 'dark:text-indigo-400',
    icon: 'text-indigo-500',
    border: 'border-indigo-500',
    ring: 'ring-indigo-500',
  },

  /** 每日探索 - 翠綠色系 */
  dailyDiscovery: {
    gradient: 'from-emerald-500 to-emerald-600',
    gradientHover: 'from-emerald-600 to-emerald-700',
    solid: 'bg-emerald-500',
    solidHover: 'bg-emerald-600',
    text: 'text-emerald-600',
    textDark: 'dark:text-emerald-400',
    icon: 'text-emerald-500',
    border: 'border-emerald-500',
    ring: 'ring-emerald-500',
  },

  /** 學習進度 - 紫羅蘭色系 */
  progress: {
    gradient: 'from-violet-500 to-violet-600',
    gradientHover: 'from-violet-600 to-violet-700',
    solid: 'bg-violet-500',
    solidHover: 'bg-violet-600',
    text: 'text-violet-600',
    textDark: 'dark:text-violet-400',
    icon: 'text-violet-500',
    border: 'border-violet-500',
    ring: 'ring-violet-500',
  },

  /** 分類管理 - 青色系 */
  categories: {
    gradient: 'from-cyan-500 to-cyan-600',
    gradientHover: 'from-cyan-600 to-cyan-700',
    solid: 'bg-cyan-500',
    solidHover: 'bg-cyan-600',
    text: 'text-cyan-600',
    textDark: 'dark:text-cyan-400',
    icon: 'text-cyan-500',
    border: 'border-cyan-500',
    ring: 'ring-cyan-500',
  },
} as const;

/**
 * 語義化色彩 - 狀態表達
 */
export const SEMANTIC_COLORS = {
  /** 成功狀態 */
  success: {
    light: 'bg-green-50 dark:bg-green-950',
    DEFAULT: 'bg-green-500',
    dark: 'bg-green-700',
    text: 'text-green-600 dark:text-green-400',
    border: 'border-green-500',
    ring: 'ring-green-500',
  },

  /** 錯誤狀態 */
  error: {
    light: 'bg-red-50 dark:bg-red-950',
    DEFAULT: 'bg-red-500',
    dark: 'bg-red-700',
    text: 'text-red-600 dark:text-red-400',
    border: 'border-red-500',
    ring: 'ring-red-500',
  },

  /** 警告狀態 */
  warning: {
    light: 'bg-yellow-50 dark:bg-yellow-950',
    DEFAULT: 'bg-yellow-500',
    dark: 'bg-yellow-700',
    text: 'text-yellow-600 dark:text-yellow-400',
    border: 'border-yellow-500',
    ring: 'ring-yellow-500',
  },

  /** 資訊狀態 */
  info: {
    light: 'bg-blue-50 dark:bg-blue-950',
    DEFAULT: 'bg-blue-500',
    dark: 'bg-blue-700',
    text: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-500',
    ring: 'ring-blue-500',
  },
} as const;

/**
 * 中性色彩 - 文字和背景
 */
export const NEUTRAL_COLORS = {
  /** 背景色 */
  background: {
    primary: 'bg-white dark:bg-slate-950',
    secondary: 'bg-slate-50 dark:bg-slate-900',
    tertiary: 'bg-slate-100 dark:bg-slate-800',
  },

  /** 文字色 */
  text: {
    primary: 'text-slate-900 dark:text-slate-50',
    secondary: 'text-slate-600 dark:text-slate-400',
    tertiary: 'text-slate-500 dark:text-slate-500',
    muted: 'text-slate-400 dark:text-slate-600',
  },

  /** 邊框色 */
  border: {
    light: 'border-slate-200 dark:border-slate-800',
    DEFAULT: 'border-slate-300 dark:border-slate-700',
    dark: 'border-slate-400 dark:border-slate-600',
  },
} as const;

/**
 * 統計卡片色彩 - 用於數據展示
 */
export const STATS_COLORS = {
  blue: {
    gradient: 'from-blue-500 to-blue-600',
    solid: 'bg-blue-500',
    text: 'text-blue-600',
    icon: 'text-blue-500',
  },
  green: {
    gradient: 'from-green-500 to-green-600',
    solid: 'bg-green-500',
    text: 'text-green-600',
    icon: 'text-green-500',
  },
  purple: {
    gradient: 'from-purple-500 to-purple-600',
    solid: 'bg-purple-500',
    text: 'text-purple-600',
    icon: 'text-purple-500',
  },
  pink: {
    gradient: 'from-pink-500 to-pink-600',
    solid: 'bg-pink-500',
    text: 'text-pink-600',
    icon: 'text-pink-500',
  },
  amber: {
    gradient: 'from-amber-500 to-amber-600',
    solid: 'bg-amber-500',
    text: 'text-amber-600',
    icon: 'text-amber-500',
  },
} as const;

/**
 * 類型定義
 */
export type FeatureKey = keyof typeof FEATURE_COLORS;
export type SemanticColorKey = keyof typeof SEMANTIC_COLORS;
export type StatsColorKey = keyof typeof STATS_COLORS;
