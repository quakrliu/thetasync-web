'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useI18n } from '@/i18n/context';
import { APP_STORE_URL } from '@/appStore';
import { Menu, X, Globe } from 'lucide-react';

export default function Header() {
  const { locale, setLocale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { key: string; href: string }[] = [
    { key: 'nav.flow', href: '#flow' },
    { key: 'nav.features', href: '#features' },
    { key: 'nav.meditation', href: '#meditation' },
    { key: 'nav.faq', href: '#faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0A1114]/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="ThetaCoach Logo"
              width={36}
              height={36}
              className="rounded-lg"
            />
            <span className="text-white font-semibold text-lg">
              {locale === 'zh-TW' ? '希塔之引' : 'ThetaCoach'}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-white/70 hover:text-[#E3B169] transition-colors"
              >
                {t(item.key as any)}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLocale(locale === 'en' ? 'zh-TW' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-sm text-white/70 hover:text-[#E3B169] hover:border-[#E3B169]/50 transition-all cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>{locale === 'en' ? '中文' : 'EN'}</span>
            </button>

            {/* CTA */}
            <a
              href={APP_STORE_URL}
              className="hidden sm:inline-flex px-4 py-2 rounded-full bg-[#E3B169] hover:bg-[#ECC386] active:scale-[0.98] text-[#1B1409] text-sm font-semibold hover:shadow-lg hover:shadow-[#E3B169]/25 transition-all"
            >
              {t('nav.download')}
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white/70 hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0A1114]/95 backdrop-blur-xl">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-white/70 hover:text-[#E3B169] transition-colors"
              >
                {t(item.key as any)}
              </a>
            ))}
            <a
              href={APP_STORE_URL}
              onClick={() => setMobileOpen(false)}
              className="block mt-3 text-center px-4 py-2 rounded-full bg-[#E3B169] hover:bg-[#ECC386] active:scale-[0.98] text-[#1B1409] font-semibold"
            >
              {t('nav.download')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
