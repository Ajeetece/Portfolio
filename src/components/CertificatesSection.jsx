import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, Maximize2, X } from 'lucide-react';
import { certificates } from '../data/portfolioData';
import { SectionHeader, easeOutExpo, staggerContainer, staggerItem } from './MotionPrimitives';

export default function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="certificates" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <SectionHeader
          eyebrow="Certifications & Achievements"
          title="Verified Credentials & Certificate Gallery"
          description="Click any certificate preview to inspect it in full size."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {certificates.map((cert) => (
            <motion.article
              key={cert.id}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className="glass-card group overflow-hidden rounded-3xl border border-[#F43F5E]/15 transition-colors hover:border-[#E11D48]/35 dark:border-rose-300/15 dark:hover:border-rose-300/35"
            >
              {/* Clickable Image Preview */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`View full-size ${cert.title}`}
                className="relative block w-full overflow-hidden border-b border-[#F43F5E]/10 bg-[#FFF5F8] text-left focus:outline-none dark:border-rose-300/10 dark:bg-[#1E0E1A]"
              >
                <img
                  src={cert.imageSrc}
                  alt={cert.alt}
                  className="aspect-[4/3] w-full bg-white object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#BE185D] shadow-md backdrop-blur-sm transition group-hover:bg-[#E11D48] group-hover:text-white dark:bg-[#23111E]/95 dark:text-[#FDA4AF]">
                  <Maximize2 className="h-3.5 w-3.5" />
                  View Full Size
                </span>
              </button>

              {/* Certificate Details */}
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#BE185D] dark:bg-[#3A162D] dark:text-[#FDA4AF]">
                    <Award className="h-3.5 w-3.5" />
                    {cert.meta}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B4C5B] dark:text-rose-200/75">
                    <Calendar className="h-3.5 w-3.5" />
                    {cert.issuedDate}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#2D1221] sm:text-xl dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#E11D48] dark:text-[#F472B6]">
                  {cert.issuer}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Full-Size Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1221]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: easeOutExpo }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#F43F5E]/20 p-4 shadow-2xl sm:p-6 dark:border-rose-300/20"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-[#2D1221] sm:text-xl dark:text-white"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#E11D48] sm:text-sm dark:text-[#FDA4AF]">
                    {selectedCert.issuer} · {selectedCert.issuedDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1F5] text-[#BE185D] transition hover:bg-[#FCE7F3] dark:bg-white/10 dark:text-rose-100 dark:hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#F43F5E]/15 bg-white">
                <img
                  src={selectedCert.imageSrc}
                  alt={selectedCert.alt}
                  className="h-auto w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
