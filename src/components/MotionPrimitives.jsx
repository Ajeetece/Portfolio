import { motion } from 'framer-motion';

export const easeOutExpo = [0.22, 1, 0.36, 1];

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: easeOutExpo,
    },
  }),
};

export const heroStaggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

export const heroStaggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOutExpo,
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: easeOutExpo,
    },
  },
};

export function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={alignment}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#F43F5E]/20 bg-[#FCE7F3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BE185D] sm:text-xs dark:border-[#FB7185]/30 dark:bg-[#3A162D] dark:text-[#FDA4AF]">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#F43F5E] to-[#EC4899]" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#2D1221] sm:text-3xl lg:text-4xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#6B4C5B] sm:text-base lg:text-lg dark:text-rose-100/80">
          {description}
        </p>
      )}
    </motion.div>
  );
}
