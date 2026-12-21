import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  HiOutlineArrowTopRightOnSquare,
  HiOutlineMagnifyingGlassPlus,
  HiOutlineXMark,
  HiOutlineArrowDownTray,
} from "react-icons/hi2";
import { SCHOOL_INFO, SPMB_CONFIG } from "../data/schoolData";

export default function PpdbSection({
  schoolInfo = SCHOOL_INFO,
  spmb = {},
  config = SPMB_CONFIG,
}) {
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  const data = {
    ...config,
    ...spmb,
  };

  const subtitle = (spmb?.subtitle || config.subtitle || "")
    .replaceAll("{schoolName}", schoolInfo.fullName || schoolInfo.name || "")
    .replaceAll("{foundation}", schoolInfo.foundation || "");

  const brochureTitle = (
    spmb?.brochureTitle ||
    config.brochureTitle ||
    ""
  ).replaceAll("{schoolName}", schoolInfo.name || "");

  useEffect(() => {
    if (!isBrochureOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsBrochureOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBrochureOpen]);

  return (
    <section
      id="spmb"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 bg-surface-subtle border-y border-line-subtle"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <span className="inline-block rounded-full bg-brand-50 border border-line-brand px-3.5 py-1 text-xs font-bold text-brand-700">
            {data.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink-primary tracking-tight">
            {data.title}
          </h2>
          <p className="text-xs sm:text-sm lg:text-base text-ink-muted leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-4 sm:p-6 lg:p-8 shadow-xs space-y-5 sm:space-y-6">
          <button
            type="button"
            onClick={() => setIsBrochureOpen(true)}
            aria-label={`Perbesar ${brochureTitle}`}
            className="group relative block w-full aspect-[297/210] overflow-hidden rounded-xl sm:rounded-2xl border border-line-subtle bg-surface-subtle cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <img
              src={data.brochureImage}
              alt={brochureTitle}
              loading="lazy"
              className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]"
            />

            <div className="absolute inset-x-0 bottom-0 p-3 flex justify-end sm:justify-center bg-gradient-to-t from-black/45 via-black/15 to-transparent sm:bg-none sm:inset-0 sm:items-center sm:group-hover:bg-black/25 transition">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 text-ink-primary px-3 py-1.5 text-[11px] sm:text-xs font-bold shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition">
                <HiOutlineMagnifyingGlassPlus className="text-base text-brand-700 shrink-0" />
                <span>{data.previewHint}</span>
              </span>
            </div>
          </button>

          <div className="flex justify-center">
            <a
              href={data.registrationUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto sm:min-w-72 min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm sm:text-base px-6 py-3 shadow-sm transition active:scale-95"
            >
              <span>{data.registrationLabel}</span>
              <HiOutlineArrowTopRightOnSquare className="text-lg shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isBrochureOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBrochureOpen(false)}
            className="fixed inset-0 z-50 bg-ink-primary/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-2xl bg-surface-base overflow-hidden shadow-2xl border border-line-subtle"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-line-subtle">
                <h3 className="text-xs sm:text-base font-bold text-ink-primary truncate">
                  {brochureTitle}
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={data.brochureImage}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white px-3 py-1.5 text-xs font-semibold transition"
                  >
                    <HiOutlineArrowDownTray className="text-sm shrink-0" />
                    <span className="hidden xs:inline">
                      {data.downloadLabel}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsBrochureOpen(false)}
                    aria-label="Tutup brosur"
                    className="w-8 h-8 rounded-lg border border-line-subtle hover:bg-surface-subtle text-ink-primary flex items-center justify-center transition cursor-pointer"
                  >
                    <HiOutlineXMark className="text-lg" />
                  </button>
                </div>
              </div>

              <div className="p-2.5 sm:p-4 bg-surface-subtle max-h-[80vh] overflow-auto">
                <div className="w-full aspect-[297/210] overflow-hidden rounded-xl bg-white">
                  <img
                    src={data.brochureImage}
                    alt={brochureTitle}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
