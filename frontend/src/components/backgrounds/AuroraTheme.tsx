import React from 'react';
import { motion } from 'framer-motion';

/**
 * 北極光主題背景
 *
 * 特點：
 * - 深色夜空基調
 * - 動態極光帶流動
 * - 閃爍星星點綴
 * - 夢幻感十足
 */
export const AuroraTheme: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* 深色夜空背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900 to-indigo-900" />

      {/* 極光帶 - 第一層 */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-60"
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent 0%,
              rgba(34, 197, 94, 0.3) 25%,
              rgba(59, 130, 246, 0.3) 50%,
              rgba(168, 85, 247, 0.3) 75%,
              transparent 100%
            )
          `,
          filter: 'blur(100px)',
        }}
        animate={{
          x: [-200, 200, -200],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* 極光帶 - 第二層 */}
      <motion.div
        className="absolute bottom-0 right-0 w-full h-full opacity-40"
        style={{
          background: `
            linear-gradient(
              120deg,
              transparent 0%,
              rgba(236, 72, 153, 0.3) 30%,
              rgba(168, 85, 247, 0.3) 60%,
              transparent 100%
            )
          `,
          filter: 'blur(120px)',
        }}
        animate={{
          x: [200, -200, 200],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* 閃爍星星 */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => {
          const size = 1 + Math.random() * 2;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: size,
                height: size,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          );
        })}
      </div>

      {/* 底部暗角 */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-slate-950/60 to-transparent" />
    </div>
  );
};
