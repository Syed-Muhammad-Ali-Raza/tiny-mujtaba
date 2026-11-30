'use client';

import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type FC, type ReactNode } from 'react';

type ThemeConfig = {
  bg: string;
  button: string;
  dot: string;
  progress: string;
};

interface CarouselNavigatorProps {
  totalSlides?: number;
  autoDelay?: number;
  themes?: ThemeConfig[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
}

const DEFAULT_TOTAL_SLIDES = 4;
const DEFAULT_AUTO_DELAY = 5000;

const DEFAULT_THEMES: ThemeConfig[] = [
  {
    bg: 'bg-zinc-100',
    button: 'bg-zinc-900',
    dot: 'bg-zinc-300',
    progress: 'bg-zinc-300',
  },
  {
    bg: 'bg-blue-100',
    button: 'bg-blue-600',
    dot: 'bg-blue-300',
    progress: 'bg-blue-300',
  },
  {
    bg: 'bg-green-100',
    button: 'bg-green-600',
    dot: 'bg-green-400',
    progress: 'bg-green-400',
  },
  {
    bg: 'bg-yellow-100',
    button: 'bg-yellow-400',
    dot: 'bg-yellow-300',
    progress: 'bg-yellow-300',
  },
];

export const CarouselNavigator: FC<CarouselNavigatorProps> = ({
  totalSlides = DEFAULT_TOTAL_SLIDES,
  autoDelay = DEFAULT_AUTO_DELAY,
  themes = DEFAULT_THEMES,
  currentIndex,
  onIndexChange,
}) => {
  const theme = themes[currentIndex];

  const goPrev = () =>
    onIndexChange((currentIndex - 1 + totalSlides) % totalSlides);

  const goNext = () => onIndexChange((currentIndex + 1) % totalSlides);

  return (
    <motion.div
      animate={{
        backgroundColor: theme.bg.replace('bg-[', '').replace(']', ''),
      }}
      className="flex items-center justify-center gap-1 rounded-full px-4 py-3 transition-colors duration-300"
    >
      <ArrowButton
        label="Previous testimonial"
        onClick={goPrev}
        themeColor={theme.button}
        disabled={currentIndex === 0}
      >
        <ChevronLeft size={24} strokeWidth={3} />
      </ArrowButton>

      <div className="flex items-center gap-1 px-1">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <Indicator
            key={i}
            index={i}
            total={totalSlides}
            isActive={i === currentIndex}
            theme={theme}
            autoDelay={autoDelay}
            onClick={() => onIndexChange(i)}
          />
        ))}
      </div>

      <ArrowButton label="Next testimonial" onClick={goNext} themeColor={theme.button}>
        <ChevronRight size={24} strokeWidth={3} />
      </ArrowButton>
    </motion.div>
  );
};

const ArrowButton = ({
  children,
  label,
  onClick,
  themeColor,
  disabled,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  themeColor: string;
  disabled?: boolean;
}) => {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm transition-colors cursor-pointer duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${disabled ? 'bg-gray-300 opacity-50' : themeColor}`}
    >
      {children}
    </motion.button>
  );
};

const Indicator = ({
  index,
  total,
  isActive,
  theme,
  autoDelay,
  onClick,
}: {
  index: number;
  total: number;
  isActive: boolean;
  theme: ThemeConfig;
  autoDelay: number;
  onClick: () => void;
}) => {
  return (
    <motion.button
      type="button"
      aria-label={`Go to testimonial ${index + 1} of ${total}`}
      aria-current={isActive ? 'true' : undefined}
      onClick={onClick}
      layout
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`relative flex h-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${isActive ? 'w-12' : 'w-6'}`}
    >
      <span
        className={`relative block h-3 w-full overflow-hidden rounded-full transition-colors duration-300 ${isActive ? theme.progress : theme.dot}`}
      >
        {isActive && (
          <motion.span
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: autoDelay / 1000, ease: 'linear' }}
            className="absolute inset-0 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]"
          />
        )}
      </span>
    </motion.button>
  );
};
