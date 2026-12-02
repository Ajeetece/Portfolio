import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { navLinks, profileData } from '../data/portfolioData';
import { easeOutExpo } from './MotionPrimitives';

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-[#FB7185] via-[#F43F5E] to-[#EC4899]"
      />

      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 xl:max-w-7xl">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          aria-label="Primary Navigation"
          className={`mt-3 flex items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border-[#F43F5E]/15 bg-white/90 shadow-lg shadow-rose-900/5 backdrop-blur-xl dark:border-rose-300/15 dark:bg-[#23111E]/88 dark:shadow-[0_12px_36px_-12px_rgba(0,0,0,0.7)]'
              : 'border-[#F43F5E]/10 bg-white/75 backdrop-blur-md dark:border-rose-300/10 dark:bg-[#23111E]/65'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex min-w-0 items-center gap-2.5 focus:outline-none"
            aria-label="Anshika Singh Home"
          >
            <motion.span
              whileHover={{ rotate: -4, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F43F5E] via-[#EC4899] to-[#BE185D] font-display text-sm font-bold tracking-tight text-white shadow-sm shadow-rose-500/25"
            >
              {profileData.monogram}
            </motion.span>
            <div className="hidden min-[360px]:block">
              <p className="truncate font-display text-sm font-bold leading-none text-[#2D1221] dark:text-white">
                {profileData.name}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#6B4C5B] dark:text-rose-200/70">
                BBA · HR &amp; Strategy
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`relative rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#BE185D] dark:text-white'
                        : 'text-[#6B4C5B] hover:text-[#2D1221] dark:text-rose-200/75 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#FCE7F3] dark:bg-rose-400/15"
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F43F5E]/15 bg-white/90 text-[#2D1221] transition hover:border-[#E11D48]/40 hover:text-[#E11D48] sm:h-9 sm:w-9 dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-rose-100 dark:hover:border-rose-300/40 dark:hover:text-rose-300"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#DB2777] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-rose-500/25 transition hover:brightness-110 sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile & Tablet Hamburger Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F43F5E]/15 bg-white/90 text-[#2D1221] lg:hidden dark:border-rose-300/15 dark:bg-[#2F1628] dark:text-rose-100"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile & Tablet Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: easeOutExpo }}
              className="mt-2 overflow-hidden rounded-2xl border border-[#F43F5E]/15 bg-white/95 p-3 shadow-2xl shadow-rose-900/10 backdrop-blur-xl lg:hidden dark:border-rose-300/15 dark:bg-[#23111E]/95"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#FCE7F3] text-[#BE185D] dark:bg-rose-400/15 dark:text-white'
                          : 'text-[#6B4C5B] hover:bg-[#FFF1F5] hover:text-[#2D1221] dark:text-rose-200/80 dark:hover:bg-white/5 dark:hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#F43F5E] to-[#EC4899]" />
                      )}
                    </motion.button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="mt-1.5 flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#DB2777] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-rose-500/25"
                >
                  Get in Touch
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
