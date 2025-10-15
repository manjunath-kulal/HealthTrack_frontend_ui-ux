import { motion } from 'motion/react';

interface MorphingBlobProps {
  className?: string;
  color?: string;
}

export function MorphingBlob({ className = '', color = 'blue' }: MorphingBlobProps) {
  const colorMap: Record<string, string> = {
    blue: 'rgba(59, 130, 246, 0.3)',
    purple: 'rgba(168, 85, 247, 0.3)',
    pink: 'rgba(236, 72, 153, 0.3)',
    green: 'rgba(34, 197, 94, 0.3)',
  };

  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360],
        borderRadius: ['50%', '40%', '50%'],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        background: `radial-gradient(circle, ${colorMap[color] || colorMap.blue}, transparent)`,
      }}
    />
  );
}
