'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type FeatureItem = {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
};

type FeatureAccordionProps = {
  features: FeatureItem[];
};

export function FeatureAccordion({ features }: FeatureAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {features.map((feature, index) => {
        const isOpen = openIndex === index;

        return (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="overflow-hidden rounded-2xl border border-blue-500/10 bg-white shadow-lg transition-all duration-300 hover:border-blue-500/20 hover:shadow-xl"
          >
            {/* Header - Always Visible */}
            <button
              onClick={() => toggleItem(index)}
              className="group flex w-full items-center justify-between p-6 text-left transition-colors duration-200 hover:bg-gray-50/50 md:p-8"
            >
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{
                    rotate: isOpen ? 360 : 0,
                    scale: isOpen ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#0066ff] to-[#00d4aa] text-2xl shadow-lg sm:h-16 sm:w-16"
                >
                  {feature.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{feature.subtitle}</p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="ml-4 shrink-0 rounded-full bg-gray-100 p-1.5 transition-colors duration-200 group-hover:bg-gray-200"
              >
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-colors duration-200 group-hover:text-foreground" />
              </motion.div>
            </button>

            {/* Content - Animated Dropdown */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-gray-100 px-6 pb-6 pt-4 md:px-8 md:pb-8 md:pt-6">
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="mb-6 text-base leading-relaxed text-muted-foreground sm:text-lg"
                    >
                      {feature.description}
                    </motion.p>
                    {feature.items.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-3 text-muted-foreground"
                      >
                        {feature.items.map((item, itemIndex) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + itemIndex * 0.05 }}
                            className="flex items-start gap-3"
                          >
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.3 + itemIndex * 0.05, type: 'spring' }}
                              className="mt-1.5 shrink-0 text-lg font-bold text-[#00d4aa]"
                            >
                              •
                            </motion.span>
                            <span className="text-sm sm:text-base">{item}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

