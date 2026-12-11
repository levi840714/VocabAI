import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'style'> {
  /** 玻璃態強度 (0-1) */
  glassIntensity?: number;
  /** 是否顯示邊框 */
  showBorder?: boolean;
  /** 自定義漸變背景 */
  gradient?: string;
  /** 子元素 */
  children: React.ReactNode;
}

/**
 * 玻璃態卡片組件 (Glassmorphism)
 *
 * 特點：
 * - 半透明背景
 * - 毛玻璃模糊效果
 * - 柔和邊框和陰影
 * - 支援漸變背景
 *
 * @example
 * ```tsx
 * <GlassCard
 *   glassIntensity={0.1}
 *   gradient="linear-gradient(135deg, rgba(147,51,234,0.15) 0%, rgba(168,85,247,0.15) 100%)"
 * >
 *   內容
 * </GlassCard>
 * ```
 */
export const GlassCard: React.FC<GlassCardProps> = ({
  glassIntensity = 0.05,
  showBorder = true,
  gradient,
  children,
  className = '',
  ...motionProps
}) => {
  const baseStyles: React.CSSProperties = {
    background: gradient || `rgba(255, 255, 255, ${glassIntensity})`,
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    boxShadow: `
      0 20px 60px -10px rgba(0, 0, 0, 0.3),
      inset 0 1px 0 rgba(255,255,255,0.1),
      ${showBorder ? '0 0 0 1px rgba(255,255,255,0.05)' : ''}
    `,
    border: showBorder ? '1px solid rgba(255,255,255,0.1)' : 'none',
  };

  return (
    <motion.div
      className={`rounded-3xl ${className}`}
      style={baseStyles}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
};
