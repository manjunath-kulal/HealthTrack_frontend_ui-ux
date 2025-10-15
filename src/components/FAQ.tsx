import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How secure is HealthTrack?',
    answer: 'HealthTrack is built with security at its core. We use bank-level 256-bit encryption, are HIPAA compliant, and undergo regular third-party security audits. Your patient data is stored in secure, redundant data centers with 99.99% uptime guarantee.'
  },
  {
    question: 'Can I integrate HealthTrack with my existing systems?',
    answer: 'Yes! HealthTrack offers seamless integration with over 100+ popular healthcare systems including EMR/EHR platforms, billing software, and lab systems. Our API allows for custom integrations, and our support team can help you get connected in minutes.'
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'We provide 24/7 customer support via chat, email, and phone. Enterprise customers get a dedicated account manager and priority support. We also offer comprehensive documentation, video tutorials, and regular training webinars for your team.'
  },
  {
    question: 'Is there a mobile app available?',
    answer: 'Yes! HealthTrack has native mobile apps for both iOS and Android. The mobile apps offer full functionality, allowing you to manage appointments, access patient records, and communicate with your team from anywhere.'
  },
  {
    question: 'What happens to my data if I cancel?',
    answer: 'You maintain complete ownership of your data. If you decide to cancel, you can export all your data in standard formats (CSV, PDF, or via API). We provide a 90-day grace period during which you can retrieve your data before permanent deletion.'
  },
  {
    question: 'Do you offer training for my team?',
    answer: 'Absolutely! We offer comprehensive onboarding and training programs. This includes live training sessions, on-demand video tutorials, detailed documentation, and ongoing support. Enterprise customers receive customized training programs tailored to their workflow.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
            <span className="text-sm text-blue-600 dark:text-blue-400">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about HealthTrack
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full"
              >
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="bg-card border border-border rounded-2xl p-6 text-left transition-all hover:border-blue-500/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold pr-8">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      {openIndex === index ? (
                        <Minus className="w-5 h-5 text-blue-500" />
                      ) : (
                        <Plus className="w-5 h-5 text-muted-foreground" />
                      )}
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-muted-foreground mt-4 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
