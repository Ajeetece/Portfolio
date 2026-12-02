import { motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  ClipboardList,
  Database,
  FileText,
  MapPin,
  Network,
} from 'lucide-react';
import { internshipExperience } from '../data/portfolioData';
import { SectionHeader, easeOutExpo, staggerContainer, staggerItem } from './MotionPrimitives';

const responsibilityIcons = {
  operations: ClipboardList,
  docs: FileText,
  coordination: Network,
  research: Database,
  report: BarChart3,
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Corporate & Administrative Exposure"
          description="Hands-on experience in HR & Administration within a public-sector power generation enterprise."
        />

        <div className="relative mt-10 pl-7 sm:mt-12 sm:pl-11">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="absolute top-2 bottom-2 left-3 w-0.5 origin-top bg-gradient-to-b from-[#F43F5E] via-[#EC4899] to-[#FBCFE8]/30 sm:left-4"
          />

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="glass-card relative rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 dark:border-rose-300/15"
          >
            {/* Corporate Timeline Node */}
            <span className="absolute top-7 -left-[27px] flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F43F5E] to-[#DB2777] text-white shadow-md sm:top-8 sm:-left-[41px] sm:h-7 sm:w-7 dark:border-[#140A12]">
              <Briefcase className="h-3.5 w-3.5" />
            </span>

            {/* Header Metadata */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#F43F5E]/10 pb-6 lg:flex-row lg:items-start dark:border-rose-300/10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#BE185D] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                  <Calendar className="h-3.5 w-3.5" />
                  {internshipExperience.duration}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#2D1221] dark:text-white">
                  {internshipExperience.position}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#E11D48] sm:text-base dark:text-[#F472B6]">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>{internshipExperience.organization}</span>
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-[#F43F5E]/15 bg-[#FFF5F8] px-4 py-2.5 text-xs font-semibold text-[#6B4C5B] sm:text-sm dark:border-rose-300/15 dark:bg-white/[0.04] dark:text-rose-100">
                <MapPin className="h-4 w-4 shrink-0 text-[#E11D48] dark:text-[#FDA4AF]" />
                <span>{internshipExperience.department}</span>
              </div>
            </div>

            {/* Key Responsibilities */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/75">
                Key Responsibilities
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {internshipExperience.responsibilities.map((item) => {
                  const Icon = responsibilityIcons[item.iconKey] || Briefcase;
                  return (
                    <motion.div
                      key={item.title}
                      variants={staggerItem}
                      whileHover={{ y: -3 }}
                      className="rounded-2xl border border-[#F43F5E]/10 bg-[#FFF5F8]/90 p-4 transition-colors hover:border-[#E11D48]/30 dark:border-rose-300/10 dark:bg-white/[0.04] dark:hover:border-rose-300/30"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#E11D48] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="mt-3 font-display text-sm font-bold text-[#2D1221] dark:text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#6B4C5B] dark:text-rose-100/75">
                        {item.detail}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
