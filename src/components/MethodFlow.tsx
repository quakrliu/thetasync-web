'use client';

import { useI18n } from '@/i18n/context';
import { motion } from 'framer-motion';

const steps = ['1', '2', '3', '4'] as const;

export default function MethodFlow() {
  const { t } = useI18n();

  return (
    <section id="flow" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium tracking-wide text-[#E3B169]"
          >
            {t('flow.badge')}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
          >
            {t('flow.title')} <span className="inline-block text-[#E3B169]">{t('flow.titleHighlight')}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-pretty text-lg leading-relaxed text-white/55"
          >
            {t('flow.subtitle')}
          </motion.p>
        </div>

        {/* Timeline: vertical on phones, horizontal on wide screens */}
        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-[#E3B169]/50 via-white/10 to-transparent lg:bottom-auto lg:left-3 lg:right-0 lg:top-[11px] lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
          <ol className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((key, i) => (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative pl-12 lg:pl-0 lg:pt-14"
              >
                <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[#E3B169]/50 bg-[#0A1114]">
                  <span className="h-2 w-2 rounded-full bg-[#E3B169]" />
                </span>
                <span className="font-mono text-sm text-white/35">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold text-white">{t(`flow.${key}.title`)}</h3>
                <p className="mt-3 max-w-prose leading-relaxed text-white/55">{t(`flow.${key}.desc`)}</p>
                <p className="mt-4 text-sm text-[#6FBFAD]">{t(`flow.${key}.where`)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
