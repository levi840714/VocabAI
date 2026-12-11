import React from 'react';
import { motion } from 'framer-motion';

/**
 * 清晨漸變主題背景 (淺色模式)
 *
 * 特點：
 * - 溫暖的清晨色調
 * - 太陽光暈效果
 * - 飄動的雲朵
 * - 柔和的光線
 */
export const MorningGradientTheme: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* 主漸變背景 - 清晨天空 */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-rose-50 to-purple-100" />

      {/* 太陽光暈 */}
      <motion.div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.4) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 雲朵效果 */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/40 blur-2xl"
            style={{
              width: 200 + Math.random() * 200,
              height: 100 + Math.random() * 100,
              top: `${Math.random() * 60}%`,
              left: `${-20 + Math.random() * 120}%`,
            }}
            animate={{
              x: [0, 100, 0],
            }}
            transition={{
              duration: 30 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
          />
        ))}
      </div>

      {/* 光線效果 */}
      <div className="absolute top-0 right-0 w-full h-full opacity-30">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 w-1 h-full bg-gradient-to-b from-yellow-200/50 to-transparent"
            style={{
              right: `${20 + i * 15}%`,
              transform: `rotate(${-15 + i * 5}deg)`,
              filter: 'blur(2px)',
            }}
          />
        ))}
      </div>

      {/* 底部漸變 */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-purple-100/30 to-transparent" />
    </div>
  );
};
