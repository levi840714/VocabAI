/**
 * Z-Index 層級系統
 *
 * 統一管理所有組件的 z-index 值，避免衝突
 *
 * @example
 * ```tsx
 * import { Z_INDEX } from '@/lib/constants/zIndex';
 *
 * <div className={`fixed z-[${Z_INDEX.modal}]`}>...</div>
 * ```
 */
export const Z_INDEX = {
  // 背景層 - 最底層
  background: 0,

  // 內容層 - 一般內容
  content: 10,

  // 導航層
  header: 30,
  bottomNav: 40,

  // 彈窗層
  dropdown: 50,
  modal: 60,
  tooltip: 70,

  // 全局層
  toast: 80,
  notification: 90,

  // 調試層 - 最高層
  debug: 9999,
} as const;

export type ZIndexKey = keyof typeof Z_INDEX;
export type ZIndexValue = (typeof Z_INDEX)[ZIndexKey];
