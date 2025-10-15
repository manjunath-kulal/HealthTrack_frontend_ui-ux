import { motion } from 'motion/react';
import { useMemo } from 'react';

export function AnimatedGrid() {
  const dots = useMemo(() => {
    const dotsArray = [];
    const rows = 20;
    const cols = 30;
    
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        dotsArray.push({ id: `${i}-${j}`, row: i, col: j });
      }
    }
    return dotsArray;
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-30">
      <div className="absolute inset-0">
        {dots.map((dot, index) => (
          <motion.div
            key={dot.id}
            className="absolute w-1 h-1 bg-blue-500 rounded-full"
            style={{
              left: `${(dot.col / 30) * 100}%`,
              top: `${(dot.row / 20) * 100}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.01,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}
