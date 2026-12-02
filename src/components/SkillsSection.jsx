import { motion } from 'framer-motion';
import { Briefcase, Check, Cpu } from 'lucide-react';
import { coreSkills, technicalSkills } from '../data/portfolioData';
import { SectionHeader, easeOutExpo, staggerContainer, staggerItem } from './MotionPrimitives';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="Skills"
          title="Core & Technical Competencies"
          description="Combining management fundamentals, interpersonal communication, and practical office & research tools."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Core Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="glass-card rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 dark:border-rose-300/15"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#E11D48] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#2D1221] dark:text-white">
                  Core Skills
                </h3>
                <p className="text-xs font-medium text-[#6B4C5B] dark:text-rose-200/75">
                  Leadership, Operations &amp; Communication
                </p>
              </div>
            </div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-6 grid gap-3 sm:grid-cols-2"
            >
              {coreSkills.map((skill) => (
                <motion.li
                  key={skill}
                  variants={staggerItem}
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="flex items-center gap-3 rounded-2xl border border-[#F43F5E]/12 bg-[#FFF5F8] px-4 py-3.5 text-sm font-semibold text-[#2D1221] transition-colors hover:border-[#E11D48]/35 dark:border-rose-300/12 dark:bg-white/[0.04] dark:text-rose-50 dark:hover:border-rose-300/35"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F43F5E] to-[#EC4899] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{skill}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Technical Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
            className="glass-card rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 dark:border-rose-300/15"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#E11D48] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                <Cpu className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#2D1221] dark:text-white">
                  Technical Skills
                </h3>
                <p className="text-xs font-medium text-[#6B4C5B] dark:text-rose-200/75">
                  Office Suite, Research &amp; Analysis Tools
                </p>
              </div>
            </div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-6 grid gap-3 sm:grid-cols-2"
            >
              {technicalSkills.map((skill) => (
                <motion.li
                  key={skill}
                  variants={staggerItem}
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="flex items-center gap-3 rounded-2xl border border-[#F43F5E]/12 bg-[#FFF5F8] px-4 py-3.5 text-sm font-semibold text-[#2D1221] transition-colors hover:border-[#E11D48]/35 dark:border-rose-300/12 dark:bg-white/[0.04] dark:text-rose-50 dark:hover:border-rose-300/35"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F43F5E] to-[#EC4899] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{skill}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
