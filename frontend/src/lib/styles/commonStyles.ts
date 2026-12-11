/**
 * 共用樣式常量
 *
 * 提供預定義的樣式組合，減少重複代碼並確保一致性
 *
 * @example
 * ```tsx
 * import { COMMON_STYLES } from '@/lib/styles/commonStyles';
 *
 * <div className={COMMON_STYLES.card.base}>...</div>
 * ```
 */

/**
 * 卡片樣式
 */
export const CARD_STYLES = {
  /** 基礎樣式 - 所有卡片共用 */
  base: 'rounded-xl shadow-lg backdrop-blur-sm transition-all duration-300',

  /** 內邊距變體 */
  padding: {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  },

  /** 樣式變體 */
  variants: {
    /** 玻璃態 - 半透明背景 */
    glass: 'bg-white/90 dark:bg-slate-800/90 border border-slate-200/50 dark:border-slate-700/50',
    /** 實心 - 不透明背景 */
    solid: 'bg-white dark:bg-slate-800',
    /** 外框 - 只有邊框 */
    outlined: 'border-2 border-slate-200 dark:border-slate-700 bg-transparent',
    /** 漸變 - 漸變背景 */
    gradient: 'bg-gradient-to-br',
  },

  /** 交互狀態 */
  interactive: {
    /** 可點擊 */
    clickable: 'cursor-pointer hover:shadow-xl active:scale-[0.98]',
    /** 可拖動 */
    draggable: 'cursor-move',
    /** 禁用 */
    disabled: 'opacity-50 cursor-not-allowed',
  },
} as const;

/**
 * 按鈕樣式
 */
export const BUTTON_STYLES = {
  /** 基礎樣式 */
  base: 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',

  /** 尺寸變體 */
  sizes: {
    xs: 'h-7 px-2 text-xs',
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-base',
    lg: 'h-11 px-6 text-lg',
    xl: 'h-12 px-8 text-xl',
    icon: 'h-10 w-10', // 正方形圖標按鈕
  },

  /** 樣式變體 */
  variants: {
    /** 主要按鈕 */
    primary: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-md hover:shadow-lg',
    /** 次要按鈕 */
    secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600',
    /** 幽靈按鈕 */
    ghost: 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300',
    /** 外框按鈕 */
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950',
    /** 危險按鈕 */
    destructive: 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 shadow-md hover:shadow-lg',
    /** 成功按鈕 */
    success: 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700 shadow-md hover:shadow-lg',
    /** 連結按鈕 */
    link: 'text-primary-500 hover:text-primary-600 underline-offset-4 hover:underline',
  },

  /** 寬度變體 */
  width: {
    auto: 'w-auto',
    full: 'w-full',
    fit: 'w-fit',
  },
} as const;

/**
 * 輸入框樣式
 */
export const INPUT_STYLES = {
  /** 基礎樣式 */
  base: 'w-full rounded-lg border bg-transparent px-3 py-2 text-base transition-colors duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none',

  /** 狀態變體 */
  states: {
    /** 默認狀態 */
    default: 'border-slate-300 dark:border-slate-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20',
    /** 錯誤狀態 */
    error: 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20',
    /** 成功狀態 */
    success: 'border-green-500 focus:border-green-600 focus:ring-2 focus:ring-green-500/20',
    /** 禁用狀態 */
    disabled: 'opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-900',
  },

  /** 尺寸變體 */
  sizes: {
    sm: 'h-9 px-2 text-sm',
    md: 'h-10 px-3 text-base',
    lg: 'h-11 px-4 text-lg',
  },
} as const;

/**
 * 文字樣式
 */
export const TEXT_STYLES = {
  /** 標題樣式 */
  heading: {
    h1: 'text-4xl font-bold leading-tight text-slate-900 dark:text-slate-50',
    h2: 'text-3xl font-bold leading-tight text-slate-900 dark:text-slate-50',
    h3: 'text-2xl font-semibold leading-tight text-slate-800 dark:text-slate-100',
    h4: 'text-xl font-semibold leading-tight text-slate-800 dark:text-slate-100',
    h5: 'text-lg font-medium leading-normal text-slate-700 dark:text-slate-200',
    h6: 'text-base font-medium leading-normal text-slate-700 dark:text-slate-200',
  },

  /** 正文樣式 */
  body: {
    large: 'text-lg leading-relaxed text-slate-700 dark:text-slate-300',
    default: 'text-base leading-normal text-slate-600 dark:text-slate-400',
    small: 'text-sm leading-normal text-slate-600 dark:text-slate-400',
  },

  /** 輔助文字樣式 */
  caption: {
    default: 'text-sm text-slate-500 dark:text-slate-500',
    muted: 'text-xs text-slate-400 dark:text-slate-600',
  },

  /** 特殊文字樣式 */
  special: {
    code: 'font-mono text-sm bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded',
    link: 'text-primary-500 hover:text-primary-600 underline-offset-4 hover:underline cursor-pointer',
    error: 'text-red-600 dark:text-red-400',
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
  },
} as const;

/**
 * 徽章樣式
 */
export const BADGE_STYLES = {
  /** 基礎樣式 */
  base: 'inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-medium',

  /** 樣式變體 */
  variants: {
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300',
    success: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    error: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
    warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    info: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  },

  /** 尺寸變體 */
  sizes: {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-base',
  },
} as const;

/**
 * 容器樣式
 */
export const CONTAINER_STYLES = {
  /** 頁面容器 */
  page: 'min-h-screen w-full',

  /** 內容容器 */
  content: {
    /** 窄容器 - 適合閱讀 */
    narrow: 'max-w-2xl mx-auto px-4 sm:px-6 lg:px-8',
    /** 標準容器 */
    default: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8',
    /** 寬容器 */
    wide: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    /** 全寬容器 */
    full: 'w-full px-4 sm:px-6 lg:px-8',
  },

  /** 區塊容器 */
  section: {
    default: 'py-8 sm:py-12 lg:py-16',
    tight: 'py-4 sm:py-6 lg:py-8',
    loose: 'py-12 sm:py-16 lg:py-24',
  },
} as const;

/**
 * 網格佈局樣式
 */
export const GRID_STYLES = {
  /** 響應式網格 */
  responsive: {
    /** 1-2-3 網格 (手機1列，平板2列，桌面3列) */
    '1-2-3': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
    /** 1-2-4 網格 */
    '1-2-4': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4',
    /** 1-3 網格 */
    '1-3': 'grid grid-cols-1 lg:grid-cols-3 gap-4',
    /** 2-4 網格 */
    '2-4': 'grid grid-cols-2 lg:grid-cols-4 gap-4',
  },

  /** 固定網格 */
  fixed: {
    1: 'grid grid-cols-1 gap-4',
    2: 'grid grid-cols-2 gap-4',
    3: 'grid grid-cols-3 gap-4',
    4: 'grid grid-cols-4 gap-4',
  },

  /** 間距變體 */
  gaps: {
    none: 'gap-0',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  },
} as const;

/**
 * Flexbox 佈局樣式
 */
export const FLEX_STYLES = {
  /** 常用佈局 */
  layouts: {
    /** 水平居中 */
    center: 'flex items-center justify-center',
    /** 垂直居中 */
    centerVertical: 'flex flex-col items-center justify-center',
    /** 左右分佈 */
    between: 'flex items-center justify-between',
    /** 起始對齊 */
    start: 'flex items-center justify-start',
    /** 結束對齊 */
    end: 'flex items-center justify-end',
    /** 垂直堆疊 */
    column: 'flex flex-col',
    /** 垂直堆疊並置中 */
    columnCenter: 'flex flex-col items-center',
  },

  /** 間距變體 */
  gaps: {
    none: 'gap-0',
    xs: 'gap-1',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  },
} as const;

/**
 * 動畫樣式
 */
export const ANIMATION_STYLES = {
  /** 過渡效果 */
  transitions: {
    fast: 'transition-all duration-150',
    normal: 'transition-all duration-300',
    slow: 'transition-all duration-500',
  },

  /** 懸停效果 */
  hover: {
    lift: 'hover:-translate-y-1 hover:shadow-lg',
    scale: 'hover:scale-105',
    scaleSmall: 'hover:scale-[1.02]',
    brightness: 'hover:brightness-110',
  },

  /** 點擊效果 */
  active: {
    scale: 'active:scale-95',
    scaleSmall: 'active:scale-[0.98]',
  },
} as const;

/**
 * 組合所有樣式常量
 */
export const COMMON_STYLES = {
  card: CARD_STYLES,
  button: BUTTON_STYLES,
  input: INPUT_STYLES,
  text: TEXT_STYLES,
  badge: BADGE_STYLES,
  container: CONTAINER_STYLES,
  grid: GRID_STYLES,
  flex: FLEX_STYLES,
  animation: ANIMATION_STYLES,
} as const;

/**
 * 工具函數 - 組合類名
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
