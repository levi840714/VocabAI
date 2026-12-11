import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useVocabulary } from '@/hooks/use-vocabulary';
import { useSettings } from '@/contexts/SettingsContext';
import { FloatingParticles } from '@/components/ui/FloatingParticles';
import { GlassCard } from '@/components/ui/GlassCard';
import {
  BookOpen,
  Plus,
  Brain,
  Zap,
  TrendingUp,
  Settings,
  Bookmark,
  Sparkles,
  Flame,
} from 'lucide-react';

// ============== 工具函數 ==============

/** 獲取時間問候語 */
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 6) return { text: '深夜好', emoji: '🌙' };
  if (hour < 12) return { text: '早安', emoji: '🌅' };
  if (hour < 18) return { text: '午安', emoji: '☀️' };
  if (hour < 22) return { text: '晚安', emoji: '🌆' };
  return { text: '深夜好', emoji: '🌙' };
};

// ============== Hero 英雄卡片 ==============

interface HeroCardProps {
  userName: string;
  reviewedToday: number;
  targetDaily: number;
  dueToday: number;
  onContinue: () => void;
  onViewStats: () => void;
}

const HeroCard: React.FC<HeroCardProps> = ({
  userName,
  reviewedToday,
  targetDaily,
  dueToday,
  onContinue,
  onViewStats,
}) => {
  const progress = (reviewedToday / targetDaily) * 100;
  const isComplete = reviewedToday >= targetDaily;
  const greeting = getGreeting();

  return (
    <GlassCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-8 mb-6"
      gradient="linear-gradient(135deg, rgba(147,51,234,0.15) 0%, rgba(168,85,247,0.15) 100%)"
    >
      {/* 浮動背景粒子 */}
      <FloatingParticles count={15} />

      {/* 內容 */}
      <div className="relative z-10">
        {/* 問候語 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <h2 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            {greeting.emoji} {greeting.text}, {userName}
          </h2>
          <p className="text-white/80 text-lg">
            你今天已經學了{' '}
            <span className="font-bold text-white text-xl">{reviewedToday}</span>{' '}
            個單字
          </p>
        </motion.div>

        {/* 進度條 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/80 text-sm font-medium">今日學習進度</span>
            <span className="text-white font-bold text-lg">{Math.round(progress)}%</span>
          </div>

          <div className="relative h-4 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                background: isComplete
                  ? 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                  : 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
                boxShadow: isComplete
                  ? '0 0 20px rgba(16,185,129,0.5)'
                  : '0 0 20px rgba(251,191,36,0.5)',
              }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
            />

            {/* 脈衝光效 */}
            {!isComplete && progress > 0 && (
              <motion.div
                className="absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                animate={{
                  x: [-100, 400],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  left: `${Math.min(progress, 100)}%`,
                  transform: 'translateX(-100%)',
                }}
              />
            )}
          </div>
        </motion.div>

        {/* 統計資訊 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
            <div className="text-white/70 text-xs mb-1">還有</div>
            <div className="text-white font-bold text-2xl">{dueToday}</div>
            <div className="text-white/70 text-xs">待複習</div>
          </div>
          <div className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
            <div className="text-white/70 text-xs mb-1">目標</div>
            <div className="text-white font-bold text-2xl">{targetDaily}</div>
            <div className="text-white/70 text-xs">每日</div>
          </div>
        </motion.div>

        {/* CTA 按鈕 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onContinue}
            className="flex-1 px-6 py-4 rounded-xl font-bold text-white relative overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
              boxShadow: '0 10px 40px -10px rgba(139,92,246,0.6)',
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
              <Flame className="w-5 h-5" />
              繼續學習
            </span>

            {/* 懸停光效 */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%', skewX: -20 }}
              whileHover={{ x: '200%' }}
              transition={{ duration: 0.8 }}
            />

            {/* 邊緣光暈 */}
            <div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                boxShadow: 'inset 0 0 20px rgba(255,255,255,0.2)',
              }}
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewStats}
            className="px-6 py-4 rounded-xl font-semibold text-white backdrop-blur-sm"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <TrendingUp className="w-6 h-6" />
          </motion.button>
        </motion.div>

        {/* 完成祝賀 */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: 1.2 }}
              className="mt-4 px-5 py-4 rounded-xl relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(5,150,105,0.2) 100%)',
                border: '1px solid rgba(16,185,129,0.3)',
              }}
            >
              <p className="text-green-200 font-bold text-center text-lg flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                太棒了！今日目標已達成！
                <Sparkles className="w-5 h-5" />
              </p>

              {/* 慶祝粒子 */}
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-green-300"
                  initial={{
                    x: '50%',
                    y: '50%',
                    opacity: 1,
                  }}
                  animate={{
                    x: `${50 + (Math.random() - 0.5) * 200}%`,
                    y: `${50 + (Math.random() - 0.5) * 200}%`,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 1 + Math.random(),
                    delay: Math.random() * 0.5,
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
};

// ============== 微型統計卡片 ==============

interface MiniStatCardProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  color: string;
  delay?: number;
}

const MiniStatCard: React.FC<MiniStatCardProps> = ({
  icon,
  value,
  label,
  color,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -4, scale: 1.02 }}
    className="relative p-5 rounded-2xl backdrop-blur-sm group cursor-pointer"
    style={{
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.1)',
    }}
  >
    {/* 懸停漸變背景 */}
    <motion.div
      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      style={{
        background: color,
      }}
    />

    {/* 內容 */}
    <div className="relative z-10">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm text-white/60 font-medium">{label}</div>
    </div>

    {/* 光暈效果 */}
    <motion.div
      className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10 blur-xl"
      style={{
        background: color,
      }}
    />
  </motion.div>
);

// ============== 大型功能卡片 ==============

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  gradient: string;
  onClick: () => void;
  badge?: string;
  delay?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  subtitle,
  gradient,
  onClick,
  badge,
  delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -6, scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="relative overflow-hidden rounded-2xl p-6 cursor-pointer group h-full"
    style={{
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.1)',
    }}
  >
    {/* 懸停漸變背景 */}
    <motion.div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
      style={{
        background: gradient,
      }}
    />

    {/* 內容 */}
    <div className="relative z-10 flex flex-col h-full">
      {/* 圖標 + 徽章 */}
      <div className="flex items-start justify-between mb-4">
        <motion.div
          className="p-3 rounded-xl bg-white/10 group-hover:bg-white/20 transition-all"
          whileHover={{ rotate: 5 }}
        >
          {icon}
        </motion.div>

        {badge && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3, type: "spring" }}
            className="px-3 py-1 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold shadow-lg"
          >
            {badge}
          </motion.div>
        )}
      </div>

      {/* 文字 */}
      <div className="flex-1">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/70 text-sm">{subtitle}</p>
      </div>

      {/* 箭頭 */}
      <motion.div
        className="text-white/50 group-hover:text-white transition-colors text-2xl mt-4 flex justify-end"
        animate={{
          x: [0, 6, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        →
      </motion.div>
    </div>

    {/* 光暈效果 */}
    <motion.div
      className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 -z-10 blur-2xl"
      style={{
        background: gradient,
      }}
    />
  </motion.div>
);

// ============== 主頁面組件 ==============

const HomePageV2: React.FC = () => {
  const navigate = useNavigate();
  const { stats, isLoading } = useVocabulary();
  const { dailyTarget } = useSettings();

  const features = [
    {
      icon: <BookOpen className="w-8 h-8 text-white" />,
      title: '單字管理',
      subtitle: `${stats?.total_words || 0} 個單字`,
      gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      path: '/vocabulary',
    },
    {
      icon: <Plus className="w-8 h-8 text-white" />,
      title: '快速新增',
      subtitle: '添加新單字到學習庫',
      gradient: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
      path: '/add-word',
    },
    {
      icon: <Brain className="w-8 h-8 text-white" />,
      title: '智能複習',
      subtitle: '科學的間隔重複學習',
      gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
      path: '/study',
      badge: stats?.due_today ? String(stats.due_today) : undefined,
    },
    {
      icon: <Zap className="w-8 h-8 text-white" />,
      title: 'AI 解析',
      subtitle: '深度單字分析',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
      path: '/ai-analysis',
    },
    {
      icon: <Bookmark className="w-8 h-8 text-white" />,
      title: '我的收藏',
      subtitle: '收藏的學習內容',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
      path: '/bookmarks',
    },
    {
      icon: <Settings className="w-8 h-8 text-white" />,
      title: '個人設定',
      subtitle: '自訂學習偏好',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
      path: '/settings',
    },
  ];

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Hero 英雄區域 */}
        <HeroCard
          userName="學習者"
          reviewedToday={stats?.reviewed_today || 0}
          targetDaily={dailyTarget}
          dueToday={stats?.due_today || 0}
          onContinue={() => navigate('/study')}
          onViewStats={() => navigate('/progress')}
        />

        {/* 統計卡片區 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <MiniStatCard
            icon="📚"
            value={stats?.total_words || 0}
            label="單字庫"
            color="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
            delay={0.1}
          />
          <MiniStatCard
            icon="🔥"
            value={7}
            label="連勝日"
            color="linear-gradient(135deg, #f59e0b 0%, #f97316 100%)"
            delay={0.2}
          />
          <MiniStatCard
            icon="✨"
            value="85%"
            label="掌握度"
            color="linear-gradient(135deg, #10b981 0%, #14b8a6 100%)"
            delay={0.3}
          />
          <MiniStatCard
            icon="➕"
            value={15}
            label="今日新增"
            color="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
            delay={0.4}
          />
        </div>

        {/* 快速操作區 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              onClick={() => navigate(feature.path)}
              delay={0.5 + index * 0.05}
            />
          ))}
        </div>

        {/* 每日探索 CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.01, y: -2 }}
          whileTap={{ scale: 0.99 }}
          className="relative overflow-hidden rounded-2xl p-6 cursor-pointer group"
          onClick={() => navigate('/daily-discovery')}
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(20,184,166,0.15) 100%)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(16,185,129,0.2)',
          }}
        >
          {/* 背景動畫 */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: 'linear-gradient(135deg, rgba(16,185,129,0.3) 0%, rgba(20,184,166,0.3) 100%)',
            }}
          />

          {/* 內容 */}
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                📖 開始今日探索！
              </div>
              <div className="text-white/80">閱讀精選文章，發現新單字與知識</div>
            </div>
            <motion.div
              className="text-white text-4xl"
              animate={{
                x: [0, 10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              →
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePageV2;
