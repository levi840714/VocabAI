/**
 * 現代化背景主題集合
 *
 * 包含三種精心設計的背景主題：
 * 1. GradientGalaxyTheme - 漸變星空（推薦）
 * 2. AuroraTheme - 北極光
 * 3. MorningGradientTheme - 清晨漸變（淺色）
 */

export { GradientGalaxyTheme } from './GradientGalaxyTheme';
export { AuroraTheme } from './AuroraTheme';
export { MorningGradientTheme } from './MorningGradientTheme';

// 主題類型定義
export type ModernBackgroundTheme = 'galaxy' | 'aurora' | 'morning';

// 主題映射
export const MODERN_BACKGROUND_THEMES = {
  galaxy: 'GradientGalaxyTheme',
  aurora: 'AuroraTheme',
  morning: 'MorningGradientTheme',
} as const;

// 主題描述
export const THEME_DESCRIPTIONS = {
  galaxy: {
    name: '漸變星空',
    description: '深邃的宇宙漸變，動態光暈效果，適合深色模式',
    preview: '🌌',
  },
  aurora: {
    name: '北極光',
    description: '夢幻的極光流動，閃爍星空，深色主題',
    preview: '🌠',
  },
  morning: {
    name: '清晨漸變',
    description: '溫暖的清晨色調，飄動雲朵，適合淺色模式',
    preview: '🌅',
  },
} as const;
