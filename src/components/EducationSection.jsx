import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { educationTimeline } from '../data/portfolioData';
import { SectionHeader, easeOutExpo, staggerContainer, staggerItem } from './MotionPrimitives';

export default function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="Education"
          title="Academic Timeline"
          description="Undergraduate management studies at Patna Women's College built on a consistent CBSE school academic record."
        />

        <div className="relative mt-10 pl-7 sm:mt-12 sm:pl-11">
          {/* Glowing Vertical Rose Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: easeOutExpo }}
            className="absolute top-2 bottom-2 left-3 w-0.5 origin-top bg-gradient-to-b from-[#F43F5E] via-[#EC4899] to-[#FBCFE8]/30 sm:left-4"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-6"
          >
            {educationTimeline.map((edu) => (
              <motion.article
                key={edu.id}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="glass-card relative rounded-3xl border border-[#F43F5E]/15 p-5 transition-colors hover:border-[#E11D48]/35 sm:p-7 dark:border-rose-300/15 dark:hover:border-rose-300/35"
              >
                {/* Timeline Node Dot */}
                <span className="absolute top-7 -left-[27px] flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F43F5E] to-[#EC4899] text-white shadow-md sm:top-8 sm:-left-[41px] sm:h-7 sm:w-7 dark:border-[#140A12]">
                  {edu.id === 'bba-pwc' ? (
                    <GraduationCap className="h-3.5 w-3.5" />
                  ) : (
                    <BookOpen className="h-3.5 w-3.5" />
                  )}
                </span>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#BE185D] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                      {edu.period}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#2D1221] sm:text-xl dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#E11D48] sm:text-base dark:text-[#F472B6]">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Status / Score Badge */}
                  <div className="w-fit shrink-0 rounded-2xl bg-gradient-to-r from-[#F43F5E] to-[#DB2777] px-4 py-2 text-xs font-bold text-white shadow-md shadow-rose-500/20 sm:text-sm">
                    {edu.status}
                  </div>
                </div>

                <div className="mt-5 border-t border-[#F43F5E]/10 pt-4 dark:border-rose-300/10">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                    {edu.focusTitle}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-lg border border-[#F43F5E]/15 bg-[#FFF5F8] px-3 py-1 text-xs font-medium text-[#9D174D] dark:border-rose-300/15 dark:bg-white/[0.05] dark:text-rose-100"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
