import { motion } from 'motion/react';
import { InfiniteScroll } from './InfiniteScroll';

const partners = [
  'Epic Systems',
  'Cerner',
  'Allscripts',
  'Athenahealth',
  'eClinicalWorks',
  'NextGen',
  'Meditech',
  'GE Healthcare',
];

const integrations = [
  'Stripe',
  'Twilio',
  'SendGrid',
  'Zapier',
  'Slack',
  'Google Cloud',
  'AWS',
  'Azure',
];

export function Partners() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
            <span className="text-sm text-blue-600 dark:text-blue-400">Integrations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Works with your{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              existing tools
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Seamlessly integrate with the healthcare systems and tools you already use
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-4 text-center">EMR/EHR Partners</p>
            <InfiniteScroll items={partners} duration={30} direction="left" />
          </div>
          
          <div>
            <p className="text-sm text-muted-foreground mb-4 text-center">Third-Party Integrations</p>
            <InfiniteScroll items={integrations} duration={25} direction="right" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Don't see your tool? We offer custom integrations via our REST API
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:border-blue-500/30 transition-colors"
          >
            View All Integrations
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
