import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Briefcase,
  Download,
  GraduationCap,
  Linkedin,
  MapPin,
  UserRound,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { easeOutExpo, heroStaggerContainer, heroStaggerItem } from './MotionPrimitives';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Ambient Pastel Pink + Rose Background Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 32, -16, 0],
            y: [0, -24, 14, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#FBCFE8]/55 blur-3xl sm:h-96 sm:w-96 dark:bg-[#F43F5E]/20"
        />
        <motion.div
          animate={{
            x: [0, -28, 18, 0],
            y: [0, 22, -16, 0],
            scale: [1, 0.94, 1.06, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/6 h-64 w-64 rounded-full bg-[#FECDD3]/55 blur-3xl sm:h-80 sm:w-80 dark:bg-[#EC4899]/15"
        />
        <div className="bg-grid-pattern absolute inset-0 opacity-75" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Core Identity, Tagline & CTAs */}
          <motion.div
            variants={heroStaggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Availability Badge */}
            <motion.div variants={heroStaggerItem}>
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[#F43F5E]/20 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#2D1221] shadow-sm shadow-rose-500/10 backdrop-blur-md dark:border-rose-300/25 dark:bg-[#281222]/85 dark:text-rose-100">
                <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 1.9, 1], opacity: [0.75, 0, 0.75] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inline-flex h-full w-full rounded-full bg-rose-400"
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#F43F5E] to-[#EC4899]" />
                </span>
                <span className="truncate sm:whitespace-normal">
                  Open to HR &amp; Business Opportunities
                </span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={heroStaggerItem}
              className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#2D1221] min-[380px]:text-4xl sm:text-5xl lg:text-6xl dark:text-white"
            >
              Hi, I&apos;m{' '}
              <span className="animate-gradient-text bg-gradient-to-r from-[#E11D48] via-[#EC4899] to-[#FB7185] bg-clip-text text-transparent dark:from-[#FDA4AF] dark:via-[#F472B6] dark:to-[#FB7185]">
                {profileData.name}
              </span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              variants={heroStaggerItem}
              className="mt-4 font-display text-base font-bold text-[#BE185D] sm:text-lg lg:text-xl dark:text-[#FDA4AF]"
            >
              {profileData.professionalTitle}
            </motion.p>

            {/* Tagline */}
            <motion.blockquote
              variants={heroStaggerItem}
              className="mt-4 border-l-2 border-[#F43F5E]/40 pl-4 text-sm italic leading-relaxed text-[#2D1221]/90 sm:text-base lg:text-lg dark:border-rose-300/40 dark:text-rose-50/90"
            >
              &ldquo;{profileData.tagline}&rdquo;
            </motion.blockquote>

            {/* Short Introduction */}
            <motion.p
              variants={heroStaggerItem}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[#6B4C5B] sm:text-base dark:text-rose-100/80"
            >
              {profileData.shortIntro}
            </motion.p>

            {/* Action Buttons: Download Resume, View My Work, LinkedIn */}
            <motion.div
              variants={heroStaggerItem}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.a
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href={profileData.resumeUrl}
                download="Anshika_Singh_Resume.pdf"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F43F5E] via-[#EC4899] to-[#DB2777] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(225,29,72,0.45)] transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#project"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#F43F5E]/25 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#2D1221] backdrop-blur-md transition hover:border-[#E11D48]/50 hover:bg-white dark:border-rose-300/20 dark:bg-[#281222]/85 dark:text-white dark:hover:border-rose-300/40 dark:hover:bg-[#34182D]"
              >
                View My Work
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anshika Singh on LinkedIn"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#F43F5E]/20 bg-[#FCE7F3]/80 px-5 py-3.5 text-sm font-semibold text-[#BE185D] transition hover:bg-[#FCE7F3] dark:border-rose-300/20 dark:bg-[#3A162D] dark:text-[#FDA4AF] dark:hover:bg-[#491C38]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Profile Photograph & Executive Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: easeOutExpo }}
            className="relative lg:col-span-5"
          >
            {/* Gentle Ambient Rose Halo */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.45, 0.78, 0.45], scale: [0.98, 1.03, 0.98] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-2 -z-10 rounded-[2rem] bg-gradient-to-tr from-[#FBCFE8]/70 via-[#FECDD3]/60 to-[#F9A8D4]/65 blur-2xl dark:from-[#F43F5E]/25 dark:via-[#EC4899]/20 dark:to-[#FB7185]/25"
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ y: -10 }}
              className="glass-card relative rounded-3xl border border-[#F43F5E]/15 p-5 sm:p-7 dark:border-rose-300/15"
            >
              {/* Profile Photograph Frame (renders /profile.jpg when supplied, graceful AS. portrait fallback otherwise) */}
              <div className="mb-5 flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left sm:gap-4">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-[#F43F5E]/30 bg-gradient-to-br from-[#FCE7F3] via-[#FFF1F5] to-[#FECDD3] shadow-lg shadow-rose-500/20 ring-4 ring-[#FCE7F3]/70 dark:border-rose-300/30 dark:from-[#3A162D] dark:to-[#281222] dark:ring-rose-400/10">
                  {!imgError ? (
                    <img
                      src={profileData.profileImage}
                      alt={`${profileData.name} portrait`}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-[#BE185D] dark:text-[#FDA4AF]">
                      <UserRound className="h-8 w-8 opacity-85" />
                      <span className="mt-1 font-display text-xs font-bold tracking-wider">
                        {profileData.monogram}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-3 min-w-0 sm:mt-0">
                  <p className="font-display text-lg font-bold text-[#2D1221] dark:text-white">
                    {profileData.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                    BBA (3rd Year) · {profileData.institution}
                  </p>
                  <p className="mt-1 text-xs text-[#6B4C5B] dark:text-rose-200/75">
                    Aspiring HR Professional
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-[#F43F5E]/10 bg-[#FFF5F8] p-3.5 dark:border-rose-300/10 dark:bg-white/[0.04]">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D48] dark:text-[#FDA4AF]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                      Education
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2D1221] dark:text-white">
                      BBA (2024–2027) — {profileData.institution}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#F43F5E]/10 bg-[#FFF5F8] p-3.5 dark:border-rose-300/10 dark:bg-white/[0.04]">
                  <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#EC4899] dark:text-[#F472B6]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                      Internship
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2D1221] dark:text-white">
                      Administrative Intern · {profileData.internshipOrg}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-[#F43F5E]/10 bg-[#FFF5F8] p-3.5 dark:border-rose-300/10 dark:bg-white/[0.04]">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FB7185] dark:text-[#FB7185]" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B4C5B] dark:text-rose-200/70">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2D1221] dark:text-white">
                      {profileData.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Focus Tags */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F43F5E]/10 pt-4 dark:border-rose-300/10">
                {profileData.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[#F43F5E]/15 bg-[#FCE7F3] px-2.5 py-1 text-xs font-medium text-[#BE185D] dark:border-rose-300/20 dark:bg-[#3A162D] dark:text-[#FDA4AF]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
