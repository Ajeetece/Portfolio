import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-[#F43F5E]/15 py-10 dark:border-rose-300/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8 xl:max-w-7xl">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#F43F5E] to-[#DB2777] font-display text-xs font-bold text-white">
              {profileData.monogram}
            </span>
            <p className="text-sm font-medium text-[#6B4C5B] dark:text-rose-200/75">
              {profileData.name} · BBA Undergraduate &amp; Aspiring HR Professional
            </p>
          </div>
          <p className="text-xs text-[#6B4C5B] dark:text-rose-200/60">
            © {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F43F5E] to-[#DB2777] text-white shadow-xl shadow-rose-500/30 transition hover:brightness-110"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
