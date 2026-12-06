'use client';

import { useI18n } from '@/i18n/context';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

// Three problems; the rest of the old list now lives in the feature grid.
const painKeys = ['1', '3', '5'] as const;

export default function PainPoints() {
  const { t } = useI18n();

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Section header */}
        <div className="self-start lg:sticky lg:top-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-wide text-[#E0806F]"
          >
            {t('pain.badge')}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
          >
            {t('pain.title')} <span className="text-[#E0806F]">{t('pain.titleHighlight')}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-white/55"
          >
            {t('pain.subtitle')}
          </motion.p>
        </div>

        {/* Problems */}
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {painKeys.map((key, i) => (
            <motion.li
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="grid grid-cols-[2.5rem_1fr] gap-4 py-8 sm:grid-cols-[3.5rem_1fr]"
            >
              <span className="pt-1 font-mono text-sm text-white/35">0{i + 1}</span>
              <div>
                <h3 className="text-xl font-semibold text-white">{t(`pain.${key}.problem`)}</h3>
                <p className="mt-2 max-w-prose leading-relaxed text-white/50">{t(`pain.${key}.detail`)}</p>
                <p className="mt-4 flex items-start gap-2 font-medium leading-snug text-[#6FBFAD]">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {t(`pain.${key}.solution`)}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
