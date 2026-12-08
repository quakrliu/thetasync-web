'use client';

import { useI18n } from '@/i18n/context';
import { APP_STORE_URL } from '@/appStore';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  const { t } = useI18n();

  return (
    <section id="cta" className="relative scroll-mt-20 py-24 sm:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#E3B169]/5 blur-[120px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8 sm:p-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            {t('cta.title')}{' '}
            <span className="text-[#E3B169]">
              {t('cta.titleHighlight')}
            </span>
          </h2>

          <p className="mt-4 text-lg text-white/50 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>

          <a
            href={APP_STORE_URL}
            className="group mt-8 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E3B169] hover:bg-[#ECC386] active:scale-[0.98] text-[#1B1409] text-lg font-semibold hover:shadow-lg hover:shadow-[#E3B169]/25 transition-all"
          >
            {t('cta.button')}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>

          <p className="mt-4 text-xs text-white/30">{t('cta.note')}</p>
        </motion.div>
      </div>
    </section>
  );
}
