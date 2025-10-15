import { motion, useInView, useMotionValue, useSpring } from 'motion/react';
import { useRef, useEffect } from 'react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ value, suffix = '', prefix = '' }: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const displayValue = useMotionValue('0');

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      displayValue.set(prefix + Math.floor(latest).toLocaleString() + suffix);
    });
    return unsubscribe;
  }, [springValue, displayValue, prefix, suffix]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {isInView ? displayValue.get() : `${prefix}0${suffix}`}
    </motion.span>
  );
}

const stats = [
  {
    value: 50000,
    suffix: '+',
    label: 'Active Users',
    description: 'Healthcare providers worldwide',
  },
  {
    value: 2000000,
    suffix: '+',
    label: 'Patients Managed',
    description: 'Across all practices',
  },
  {
    value: 99.9,
    suffix: '%',
    label: 'Uptime',
    description: 'Reliable and secure',
  },
  {
    value: 40,
    suffix: '%',
    label: 'Time Saved',
    description: 'On administrative tasks',
  },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted by healthcare professionals{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              everywhere
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of practices already using HealthTrack
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ duration: 0.5 }}
                className="inline-block"
              >
                <div className="text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
              </motion.div>
              <div className="font-semibold mb-1">{stat.label}</div>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
              
              {/* Animated underline */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '60%' }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </motion.div>
          ))}
        </div>

        {/* Additional Visual Element */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-border"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold mb-2">ISO 27001</div>
              <p className="text-sm text-muted-foreground">Security Certified</p>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">HIPAA</div>
              <p className="text-sm text-muted-foreground">Compliant Platform</p>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">SOC 2</div>
              <p className="text-sm text-muted-foreground">Type II Certified</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
