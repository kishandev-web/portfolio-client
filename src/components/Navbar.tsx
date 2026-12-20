import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks } from '../data/portfolio';
import { profileConfig } from '../config/profile';

export const KGMonogram = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="12" fill="#14181F" />
    <rect x="1.5" y="1.5" width="61" height="61" rx="10.5" stroke="#F1EFEA" strokeOpacity="0.18" />
    <path
      d="M18 19V45M18 32L31 19M24 26L32 45"
      stroke="#F1EFEA"
      strokeWidth="3.4"
      strokeLinecap="square"
    />
    <path
      d="M47 24.5C45.4 21.6 42.5 19.5 39 19.5C34.2 19.5 31 23.6 31 32C31 40.4 34.2 44.5 39.2 44.5C43.8 44.5 46.8 41.2 47 36.2V33.2H40"
      stroke="#34D399"
      strokeWidth="3.4"
      strokeLinecap="square"
    />
  </svg>
);

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('kg-theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-hairline shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-1 focus-visible:ring-emeraldSignal rounded"
          aria-label="Kishan Gupta Home"
        >
          <KGMonogram className="w-9 h-9 transition-transform duration-300 group-hover:scale-[1.03]" />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-semibold text-sm tracking-tight text-bone">
              {profileConfig.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-bone-subtle mt-1">
              {profileConfig.title}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm transition-colors ${
                  isActive ? 'text-bone' : 'text-bone-muted hover:text-bone'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-3.5 -bottom-[1px] h-[1.5px] bg-emeraldSignal"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to warm light theme' : 'Switch to slate dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-hairline bg-obsidian-800 text-bone-muted hover:text-bone hover:border-hairlineStrong transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-bone text-obsidian font-medium text-sm hover:bg-emeraldSignal hover:text-white dark:hover:text-obsidian transition-colors"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-hairline bg-obsidian-800 text-bone"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden bg-obsidian-900 border-b border-hairline"
          >
            <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1">
              {navLinks.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm transition-colors ${
                      isActive
                        ? 'text-emeraldSignal bg-emeraldSignal/5'
                        : 'text-bone-muted hover:text-bone hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emeraldSignal" />}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-bone text-obsidian font-medium text-sm"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
