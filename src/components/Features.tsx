'use client';

import Image from 'next/image';
import { useI18n } from '@/i18n/context';
import { motion } from 'framer-motion';
import { Brain, Orbit, Download, Database, Hand, RotateCcw, Languages, Mic } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type FeatureKey = 'digging' | 'meditation' | 'download' | 'beliefs' | 'muscle' | 'ritual' | 'bilingual';

interface Cell {
  key: FeatureKey;
  icon: LucideIcon;
  color: string;
  /** Grid placement (3 columns on desktop). */
  span: string;
}

// Bento layout: the voice coach is the biggest cell.
const cells: Cell[] = [
  { key: 'digging', icon: Brain, color: '#E3B169', span: 'md:col-span-2 lg:row-span-2' },
  { key: 'meditation', icon: Orbit, color: '#6FBFAD', span: '' },
  { key: 'download', icon: Download, color: '#E3B169', span: '' },
  { key: 'beliefs', icon: Database, color: '#6FBFAD', span: '' },
  { key: 'muscle', icon: Hand, color: '#A898E0', span: '' },
  { key: 'ritual', icon: RotateCcw, color: '#E3B169', span: 'md:col-span-2 lg:col-span-1' },
  { key: 'bilingual', icon: Languages, color: '#6FBFAD', span: 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between' },
];

// The coach's glowing orb, drawn in CSS to echo the app's coach screen.
function CoachOrb({ label }: { label: string }) {
  return (
    <div className="relative mt-10 flex flex-col items-center lg:my-auto">
      <div aria-hidden className="relative flex h-56 w-56 items-center justify-center lg:h-64 lg:w-64">
        <div className="absolute inset-0 animate-pulse rounded-full bg-[#6FBFAD]/20 blur-3xl" />
        <div
          className="h-36 w-36 rounded-full lg:h-44 lg:w-44"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #D8F4EC 0%, #9AD8C9 22%, #5FAE9D 55%, #24504A 100%)',
            boxShadow: '0 0 90px rgba(111, 191, 173, 0.45)',
          }}
        />
      </div>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/70">
        <Mic className="h-4 w-4 text-[#E3B169]" />
        {label}
      </p>
    </div>
  );
}

export default function Features() {
  const { locale, t } = useI18n();
  const lang = locale === 'zh-TW' ? 'zh' : 'en';

  return (
    <section id="features" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header: title left, intro right */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-medium tracking-wide text-[#6FBFAD]"
            >
              {t('features.badge')}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-balance text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
            >
              {t('features.title')} <span className="text-[#E3B169]">{t('features.titleHighlight')}</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-lg text-pretty text-lg leading-relaxed text-white/55"
          >
            {t('features.subtitle')}
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cells.map((cell, i) => {
            const Icon = cell.icon;
            return (
              <motion.div
                key={cell.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 transition-colors duration-300 hover:border-white/15 hover:bg-white/[0.05] ${cell.span}`}
              >
                {/* Soft light from the top on hover */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: `radial-gradient(circle at 30% 0%, ${cell.color}14 0%, transparent 60%)` }}
                />

                <div className="relative">
                  <div
                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${cell.color}1f` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: cell.color }} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{t(`features.${cell.key}.title`)}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-white/55">{t(`features.${cell.key}.desc`)}</p>
                </div>

                {cell.key === 'digging' && <CoachOrb label={t('features.digging.voice')} />}

                {cell.key === 'bilingual' && (
                  <p aria-hidden className="relative mt-6 text-3xl font-semibold text-white/15 lg:mt-0 lg:text-4xl">
                    中文 · English
                  </p>
                )}

                {cell.key === 'download' && (
                  <div className="relative -mx-2 mt-6 overflow-hidden rounded-2xl border border-white/10">
                    <Image
                      src={`/screens/${lang}-affirmation.webp`}
                      alt={t('features.affirmationShotAlt')}
                      width={720}
                      height={lang === 'zh' ? 516 : 578}
                      sizes="(min-width: 1024px) 340px, 90vw"
                      className="block h-auto w-full"
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
