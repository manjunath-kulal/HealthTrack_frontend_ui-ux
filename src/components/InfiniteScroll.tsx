import { motion } from 'motion/react';

interface InfiniteScrollProps {
  items: string[];
  duration?: number;
  direction?: 'left' | 'right';
}

export function InfiniteScroll({ items, duration = 20, direction = 'left' }: InfiniteScrollProps) {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-8">
      <motion.div
        className="flex gap-8"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-48 h-24 bg-card border border-border rounded-xl flex items-center justify-center hover:border-blue-500/30 transition-colors"
          >
            <span className="text-muted-foreground font-semibold">{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
