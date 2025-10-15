import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, FileText, Users, Bell, Shield, BarChart3, Clock, Zap } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { SpotlightCard } from './SpotlightCard';

const features = [
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'AI-powered appointment scheduling that reduces no-shows by 40%',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FileText,
    title: 'Digital Records',
    description: 'Secure, searchable patient records with instant access anywhere',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Users,
    title: 'Patient Portal',
    description: 'Self-service portal for patients to manage appointments and records',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Bell,
    title: 'Smart Reminders',
    description: 'Automated notifications for appointments and medication schedules',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Shield,
    title: 'HIPAA Compliant',
    description: 'Bank-level encryption and compliance with healthcare regulations',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Real-time insights into practice performance and patient trends',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Clock,
    title: '24/7 Access',
    description: 'Access your practice management tools from anywhere, anytime',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Fast Integration',
    description: 'Connect with existing systems in minutes, not months',
    color: 'from-yellow-500 to-orange-500',
  },
];

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(59,130,246,0.05),transparent_50%)] -z-10" />
      
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4"
          >
            <span className="text-sm text-blue-600 dark:text-blue-400">Features</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Everything you need to manage{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              healthcare
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed for modern healthcare practices
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={index === 0 || index === 5 ? 'lg:col-span-2' : ''}
              >
                <TiltCard maxTilt={8}>
                  <SpotlightCard className={`group relative bg-card border border-border rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 h-full`}>
                    {/* Icon with Gradient Background */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-4 group-hover:shadow-lg transition-shadow`}
                    >
                      <Icon className="w-full h-full text-white" />
                    </motion.div>

                    {/* Content */}
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>

                    {/* Hover Glow Effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10`} />
                  </SpotlightCard>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Showcase - Large Bento */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 grid md:grid-cols-2 gap-4"
        >
          {/* Left Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-border hover:border-blue-500/30 transition-all"
          >
            <h3 className="text-2xl font-semibold mb-4">Intuitive Dashboard</h3>
            <p className="text-muted-foreground mb-6">
              Monitor your practice at a glance with real-time metrics and insights
            </p>
            <div className="space-y-3">
              {[
                { icon: '📊', title: 'Real-time Analytics', desc: 'Track key metrics instantly' },
                { icon: '📈', title: 'Performance Insights', desc: 'Data-driven decisions' },
                { icon: '🎯', title: 'Custom Reports', desc: 'Tailored to your needs' }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  className="flex items-center gap-3 p-3 bg-card rounded-lg"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xl">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-border hover:border-purple-500/30 transition-all"
          >
            <h3 className="text-2xl font-semibold mb-4">Mobile First</h3>
            <p className="text-muted-foreground mb-6">
              Manage your practice on the go with our native mobile apps
            </p>
            <div className="bg-card rounded-xl p-4 border border-border">
              <div className="space-y-3">
                <div className="h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-sm font-medium mb-1">📱 iOS & Android Apps</p>
                    <p className="text-xs text-muted-foreground">Available on App Store & Google Play</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded" />
                  <span className="text-xs font-medium">98%</span>
                </div>
                <p className="text-xs text-muted-foreground">User satisfaction rating</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
