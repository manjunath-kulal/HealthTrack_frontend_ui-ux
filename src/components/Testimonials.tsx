import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Family Practice Physician',
    content: 'HealthTrack has completely transformed how we manage our practice. The scheduling system alone has saved us countless hours.',
    rating: 5,
    avatar: 'SJ',
  },
  {
    name: 'Michael Chen',
    role: 'Practice Manager',
    content: 'The analytics dashboard gives us insights we never had before. We can make data-driven decisions that improve patient care.',
    rating: 5,
    avatar: 'MC',
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Pediatric Specialist',
    content: 'Our patients love the portal feature. They can easily access their records and schedule appointments without calling our office.',
    rating: 5,
    avatar: 'ER',
  },
  {
    name: 'James Williams',
    role: 'Clinic Director',
    content: 'Implementation was seamless and the support team is outstanding. Best decision we made for our clinic this year.',
    rating: 5,
    avatar: 'JW',
  },
  {
    name: 'Dr. Lisa Thompson',
    role: 'Orthopedic Surgeon',
    content: 'The mobile app is a game-changer. I can check patient records and update notes between surgeries without being tied to my desk.',
    rating: 5,
    avatar: 'LT',
  },
  {
    name: 'Robert Martinez',
    role: 'Healthcare Administrator',
    content: 'HIPAA compliance was our biggest concern, and HealthTrack exceeded our expectations. Security is clearly a top priority.',
    rating: 5,
    avatar: 'RM',
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent -z-10" />
      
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
            className="inline-block px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-4"
          >
            <span className="text-sm text-pink-600 dark:text-pink-400">Testimonials</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Loved by healthcare{' '}
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              professionals
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers have to say about their experience
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="bg-card rounded-2xl p-6 border border-border hover:border-pink-500/30 transition-all duration-300 group"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                  >
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  </motion.div>
                ))}
              </div>

              {/* Content */}
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-semibold"
                >
                  {testimonial.avatar}
                </motion.div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 text-muted-foreground"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">4.9/5</div>
            <div className="text-sm">Average Rating</div>
          </div>
          <div className="h-12 w-px bg-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">2,500+</div>
            <div className="text-sm">Reviews</div>
          </div>
          <div className="h-12 w-px bg-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">98%</div>
            <div className="text-sm">Satisfaction Rate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
