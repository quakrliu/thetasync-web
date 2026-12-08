'use client';

import { useI18n } from '@/i18n/context';
import { APP_STORE_URL } from '@/appStore';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

// Fixed star positions so the server and browser render the same sky.
const stars = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37.7 + 11) % 100,
  top: (i * 61.3 + 7) % 100,
  duration: 2 + (i % 5) * 0.6,
  delay: (i % 7) * 0.3,
}));

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Hero() {
  const { locale, t } = useI18n();
  const lang = locale === 'zh-TW' ? 'zh' : 'en';

  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pb-20 pt-28 lg:pb-24 lg:pt-32">
      {/* Background effects: aurora above, candlelight glow below */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="aurora" />
        <div className="absolute bottom-0 right-[10%] h-[520px] w-[520px] rounded-full bg-[#E3B169]/[0.06] blur-[130px]" />
      </div>

      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/30"
            style={{ left: `${star.left}%`, top: `${star.top}%` }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: star.duration, repeat: Infinity, delay: star.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        {/* Copy */}
        <div>
          <motion.p {...fadeUp(0)} className="flex items-center gap-2 text-sm font-medium tracking-wide text-[#E3B169]">
            <Sparkles className="h-4 w-4" />
            {t('hero.badge')}
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-6 text-balance text-[2.6rem] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
          >
            {t('hero.title')}
            <br />
            <span className="text-[#E3B169]">{t('hero.titleHighlight')}</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/65">
            {t('hero.subtitle')}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={APP_STORE_URL}
              className="rounded-full bg-[#E3B169] px-7 py-3.5 text-lg font-semibold text-[#1B1409] transition hover:bg-[#ECC386] hover:shadow-xl hover:shadow-[#E3B169]/20 active:scale-[0.98]"
            >
              {t('hero.cta')}
            </a>
            <a href="#flow" className="group inline-flex items-center gap-2 text-white/75 transition-colors hover:text-white">
              {t('hero.ctaSecondary')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.p {...fadeUp(0.45)} className="mt-6 text-sm text-white/45">
            {t('hero.comingSoon')}
          </motion.p>
        </div>

        {/* Real app screens: coach in front, meditation behind */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-[250px] sm:w-[400px] lg:mr-0 lg:w-[420px]"
        >
          <PhoneFrame
            src={`/screens/${lang}-meditate.webp`}
            alt={t('features.meditationShotAlt')}
            width={720}
            height={1500}
            sizes="230px"
            className="absolute left-0 top-14 hidden w-[220px] -rotate-6 opacity-50 sm:block"
          />
          <PhoneFrame
            src={`/screens/${lang}-coach.webp`}
            alt={t('features.coachShotAlt')}
            width={720}
            height={1500}
            priority
            sizes="(min-width: 640px) 270px, 250px"
            className="relative z-10 w-[250px] rotate-[3deg] sm:ml-auto sm:w-[265px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
