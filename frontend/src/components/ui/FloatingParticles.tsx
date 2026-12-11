import React from 'react';
import { motion } from 'framer-motion';

interface FloatingParticlesProps {
  /** 粒子數量 */
  count?: number;
  /** 粒子顏色 */
  color?: string;
  /** 粒子大小 (px) */
  size?: number;
}

/**
 * 浮動粒子組件
 *
 * 用於增強視覺效果，創造動態背景
 *
 * @example
 * ```tsx
 * <FloatingParticles count={20} color="white" size={1.5} />
 * ```
 */
export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 20,
  color = 'white',
  size = 1.5,
}) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-${color}/30`}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
