import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Target } from 'lucide-react';
import { featuredProject } from '../data/portfolioData';
import { SectionHeader, easeOutExpo, staggerContainer, staggerItem } from './MotionPrimitives';

export default function FeaturedProjectSection() {
  return (
    <section id="project" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="Featured Project"
          title="Research & Organizational Study"
          description="In-depth study on employee capability building and job design conducted in alignment with BSPGCL internship exposure."
        />

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="glass-card mt-10 rounded-3xl border border-[#F43F5E]/15 p-6 sm:p-8 lg:p-10 dark:border-rose-300/15"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Project Overview & Objective */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#BE185D] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                <BookOpen className="h-3.5 w-3.5" />
                {featuredProject.category}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#2D1221] sm:text-3xl dark:text-white">
                {featuredProject.title}
              </h3>

              <p className="mt-2 text-sm font-semibold text-[#E11D48] dark:text-[#F472B6]">
                {featuredProject.organization}
              </p>

              <div className="mt-6 rounded-2xl border border-[#F43F5E]/15 bg-[#FFF5F8] p-5 dark:border-rose-300/15 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E11D48] dark:text-[#FDA4AF]">
                  <Target className="h-4 w-4" />
                  Project Objective
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#2D1221] sm:text-base dark:text-rose-50">
                  {featuredProject.objective}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#F43F5E]/15 bg-[#FFF1F5] px-3 py-1 text-xs font-medium text-[#9D174D] dark:border-rose-300/15 dark:bg-white/[0.06] dark:text-rose-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Individual Contributions */}
            <div className="flex flex-col justify-center rounded-2xl border border-[#F43F5E]/10 bg-white/80 p-6 sm:p-7 lg:col-span-6 dark:border-rose-300/10 dark:bg-white/[0.03]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/75">
                Individual Contribution
              </p>

              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-5 space-y-4"
              >
                {featuredProject.contributions.map((item) => (
                  <motion.li
                    key={item}
                    variants={staggerItem}
                    className="flex items-start gap-3 rounded-xl border border-[#F43F5E]/10 bg-[#FFF5F8] p-4 dark:border-rose-300/10 dark:bg-white/[0.04]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D48] dark:text-[#FDA4AF]" />
                    <span className="text-sm font-medium text-[#2D1221] sm:text-base dark:text-rose-50">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
