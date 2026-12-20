import { useState } from "react";
import { motion } from "motion/react";
import {
  HiOutlineBuildingLibrary,
  HiOutlineSparkles,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlineCheckBadge,
} from "react-icons/hi2";
import {
  PROFILE_CONFIG,
  SCHOOL_INFO,
  SCHOOL_MISSIONS,
  ADAB_VALUES,
} from "../data/schoolData";

export default function ProfileSection({
  schoolInfo = SCHOOL_INFO,
  adabValues = ADAB_VALUES,
  missions = SCHOOL_MISSIONS,
  config = PROFILE_CONFIG,
}) {
  const [copiedNpsn, setCopiedNpsn] = useState(false);

  const handleCopyNpsn = async () => {
    try {
      await navigator.clipboard.writeText(schoolInfo.npsn);
      setCopiedNpsn(true);
      setTimeout(() => setCopiedNpsn(false), 2000);
    } catch {
      setCopiedNpsn(false);
    }
  };

  const historyText =
    schoolInfo.history ||
    config.history.fallbackTemplate.replace("{fullName}", schoolInfo.fullName);

  return (
    <section
      id="profil"
      className="py-12 sm:py-16 lg:py-24 bg-surface-subtle border-y border-line-subtle"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
            {config.title}
          </h2>
          <p className="text-xs sm:text-base text-ink-muted">
            {config.subtitle}
          </p>
        </div>

        {/* Tentang & Sejarah */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-5 sm:p-8 shadow-xs space-y-2.5"
        >
          <p className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-brand-700">
            {config.history.eyebrow}
          </p>
          <h3 className="text-lg sm:text-2xl font-extrabold text-ink-primary tracking-tight">
            {config.history.titlePrefix} {schoolInfo.name}
          </h3>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            {historyText}
          </p>
        </motion.div>

        {/* 1. Visi, Misi & Nilai Inti (ADAB) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-5 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center text-xl shrink-0">
              <HiOutlineSparkles />
            </div>
            <h3 className="text-base sm:text-xl font-bold text-ink-primary">
              {config.visionMissionTitle}
            </h3>
          </div>

          <blockquote className="rounded-2xl border-l-4 border-brand-600 bg-surface-tint p-4 sm:p-5 text-sm sm:text-base font-semibold text-brand-950 italic leading-relaxed">
            &ldquo;{config.visionQuote}&rdquo;
          </blockquote>

          {/* Misi */}
          <ul className="space-y-2.5 text-xs sm:text-sm text-ink-secondary">
            {missions.map((mission) => (
              <li key={mission} className="flex items-start gap-2.5">
                <HiOutlineCheckBadge className="text-brand-600 text-lg shrink-0 mt-0.5" />
                <span className="leading-relaxed">{mission}</span>
              </li>
            ))}
          </ul>

          {/* 4 Nilai Inti ADAB */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {adabValues.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-line-subtle bg-surface-subtle p-3.5 sm:p-4 hover:border-brand-300 transition"
              >
                <span className="inline-block text-lg font-extrabold text-brand-700 mb-0.5">
                  {val.letter}
                </span>
                <h4 className="font-bold text-ink-primary text-xs sm:text-sm">
                  {val.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-ink-muted mt-0.5 leading-snug">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 2. Identitas & Legalitas Resmi */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-5 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center text-xl shrink-0">
              <HiOutlineBuildingLibrary />
            </div>
            <h3 className="text-base sm:text-xl font-bold text-ink-primary">
              {config.identityTitle}
            </h3>
          </div>

          {/* Banner Akreditasi */}
          <div className="flex items-center gap-3.5 sm:gap-4 rounded-2xl border border-line-brand bg-brand-50/70 p-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-brand-600 text-white font-extrabold text-lg sm:text-xl flex items-center justify-center shrink-0">
              {config.accreditationBadge}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-brand-900 text-sm sm:text-base">
                {schoolInfo.accreditation}
              </p>
              <p className="text-xs text-brand-700 mt-0.5 break-words">
                {schoolInfo.accreditationSk}
              </p>
            </div>
          </div>

          {/* Rincian Identitas Responsif */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl border border-line-subtle bg-surface-subtle p-4 space-y-1">
              <dt className="text-ink-muted">{config.labels.schoolName}</dt>
              <dd className="font-semibold text-ink-primary">
                {schoolInfo.fullName}
              </dd>
            </div>

            <div className="rounded-2xl border border-line-subtle bg-surface-subtle p-4 space-y-1">
              <dt className="text-ink-muted">{config.labels.npsn}</dt>
              <dd className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-brand-700">
                  {schoolInfo.npsn}
                </span>
                <button
                  type="button"
                  onClick={handleCopyNpsn}
                  title={config.labels.copyTitle}
                  className="min-h-7 inline-flex items-center gap-1 rounded-md border border-line-brand bg-brand-50 hover:bg-brand-100 text-brand-800 px-2.5 py-1 text-[11px] font-semibold transition active:scale-95 cursor-pointer"
                >
                  {copiedNpsn ? (
                    <>
                      <HiOutlineCheck className="text-brand-700" />
                      {config.labels.copied}
                    </>
                  ) : (
                    <>
                      <HiOutlineClipboardDocument />
                      {config.labels.copy}
                    </>
                  )}
                </button>
              </dd>
            </div>

            <div className="rounded-2xl border border-line-subtle bg-surface-subtle p-4 space-y-1">
              <dt className="text-ink-muted">{config.labels.status}</dt>
              <dd className="font-semibold text-ink-primary">
                {schoolInfo.status}
              </dd>
            </div>

            <div className="rounded-2xl border border-line-subtle bg-surface-subtle p-4 space-y-1">
              <dt className="text-ink-muted">{config.labels.foundation}</dt>
              <dd className="font-semibold text-ink-primary">
                {schoolInfo.foundation}
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
