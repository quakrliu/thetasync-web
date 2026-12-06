'use client';

import { useState } from 'react';
import { useI18n } from '@/i18n/context';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Mail } from 'lucide-react';

const faqKeys = ['1', '2', '3', '4', '5', '6'] as const;

export default function FAQ() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Section header */}
        <div className="self-start lg:sticky lg:top-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-wide text-[#E3B169]"
          >
            {t('faq.badge')}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
          >
            {t('faq.title')} <span className="text-[#E3B169]">{t('faq.titleHighlight')}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-white/55"
          >
            {t('faq.more')}{' '}
            <a
              href={`mailto:${t('footer.supportEmail')}`}
              className="inline-flex items-center gap-1.5 text-[#E3B169] underline-offset-4 transition-colors hover:text-[#ECC386] hover:underline"
            >
              <Mail className="h-4 w-4" />
              {t('faq.contact')}
            </a>
          </motion.p>
        </div>

        {/* Questions */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqKeys.map((key, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-white transition-colors hover:text-[#ECC386]"
                >
                  <span className="text-lg font-medium">{t(`faq.${key}.q`)}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-white/40 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-prose pb-6 leading-relaxed text-white/55">{t(`faq.${key}.a`)}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
