import { motion } from 'framer-motion';
import { BarChart3, CheckCircle2, Compass, Users } from 'lucide-react';
import { pillars, profileData } from '../data/portfolioData';
import {
  SectionHeader,
  easeOutExpo,
  fadeUpVariant,
  staggerContainer,
  staggerItem,
} from './MotionPrimitives';

const pillarIcons = {
  hr: Users,
  analysis: BarChart3,
  strategy: Compass,
};

export default function AboutPillars() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="About Me"
          title="People-Centered Thinking Backed by Practical Administration"
        />

        {/* Engaging Introduction + Core Strengths */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="glass-card mt-8 rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 dark:border-rose-300/15"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {profileData.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-[#6B4C5B] sm:text-base dark:text-rose-100/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#F43F5E]/10 bg-[#FFF5F8] p-5 lg:col-span-4 dark:border-rose-300/10 dark:bg-white/[0.04]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E11D48] dark:text-[#FDA4AF]">
                  Key Personal Strengths
                </p>
                <ul className="mt-4 space-y-3">
                  {profileData.aboutStrengths.map((strength) => (
                    <li
                      key={strength}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#2D1221] dark:text-white"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E11D48] dark:text-[#FDA4AF]" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 border-t border-[#F43F5E]/10 pt-3 text-xs text-[#6B4C5B] dark:border-rose-300/10 dark:text-rose-200/75">
                Patna Women&apos;s College · BSPGCL Intern
              </p>
            </div>
          </div>
        </motion.div>

        {/* Three Focus Pillars */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {pillars.map((pillar) => {
            const Icon = pillarIcons[pillar.id] || Users;
            return (
              <motion.article
                key={pillar.id}
                variants={staggerItem}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: easeOutExpo } }}
                className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F43F5E]/15 p-6 transition-colors hover:border-[#E11D48]/35 dark:border-rose-300/15 dark:hover:border-rose-300/35"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FCE7F3] to-[#FFE4E6] text-[#E11D48] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:from-[#3A162D] dark:to-[#4A1936] dark:text-[#FDA4AF]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#2D1221] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E11D48] dark:text-[#F472B6]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B4C5B] dark:text-rose-100/80">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
