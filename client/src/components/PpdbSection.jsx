import {
  HiOutlineCalendarDays,
  HiOutlineDocumentCheck,
  HiOutlineCheckCircle,
  HiOutlineChatBubbleLeftRight,
  HiOutlineDocumentArrowDown,
} from "react-icons/hi2";
import {
  PPDB_CONFIG,
  SCHOOL_INFO,
  PPDB_STEPS,
  PPDB_WAVES,
  PPDB_REQUIREMENTS,
} from "../data/schoolData";

export default function PpdbSection({
  schoolInfo = SCHOOL_INFO,
  steps = PPDB_STEPS,
  waves = PPDB_WAVES,
  requirements = PPDB_REQUIREMENTS,
  config = PPDB_CONFIG,
}) {
  const waDigits = (
    schoolInfo.whatsapp ||
    schoolInfo.whatsappDisplay ||
    ""
  ).replace(/\D/g, "");
  const normalizedWa = waDigits.startsWith("0")
    ? `62${waDigits.slice(1)}`
    : waDigits;

  const waDaftarUrl = `https://wa.me/${normalizedWa}?text=${encodeURIComponent(
    config.cta.registerMessageTemplate.replace("{schoolName}", schoolInfo.name),
  )}`;

  const waBrosurUrl = `https://wa.me/${normalizedWa}?text=${encodeURIComponent(
    config.cta.brochureMessageTemplate.replace("{schoolName}", schoolInfo.name),
  )}`;

  return (
    <section
      id="ppdb"
      className="py-12 sm:py-16 lg:py-24 bg-surface-subtle border-y border-line-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
            {config.title}
          </h2>
          <p className="text-xs sm:text-base text-ink-muted">
            {config.subtitle}
          </p>
        </div>

        {/* 4 Langkah Alur Pendaftaran */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-line-subtle bg-surface-base p-5 sm:p-6 shadow-xs space-y-3"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center">
                {item.step}
              </div>
              <h3 className="font-bold text-ink-primary text-sm sm:text-base">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 2 Kolom: Jadwal Gelombang & Persyaratan Dokumen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
          {/* Jadwal Gelombang */}
          <div className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-5 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5">
              <HiOutlineCalendarDays className="text-2xl text-brand-600 shrink-0" />
              <h3 className="text-base sm:text-xl font-bold text-ink-primary">
                {config.wavesTitle}
              </h3>
            </div>

            <div className="space-y-3 sm:space-y-3.5">
              {waves.map((wave) => (
                <div
                  key={wave.name}
                  className={`rounded-2xl border p-4 transition ${
                    wave.isOpen
                      ? "border-brand-300 bg-surface-tint"
                      : "border-line-subtle bg-surface-subtle"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-sm sm:text-base text-ink-primary">
                        {wave.name}
                      </h4>
                      {wave.isOpen && (
                        <span className="rounded-md bg-brand-600 text-white text-[10px] font-bold px-2 py-0.5 uppercase">
                          {wave.status}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        wave.isOpen ? "text-brand-700" : "text-ink-muted"
                      }`}
                    >
                      {wave.quota}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary mt-1.5">
                    {wave.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Persyaratan Dokumen */}
          <div className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-5 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <HiOutlineDocumentCheck className="text-2xl text-brand-600 shrink-0" />
                <h3 className="text-base sm:text-xl font-bold text-ink-primary">
                  {config.requirementsTitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {requirements.map((req) => (
                  <div
                    key={req}
                    className="flex items-start gap-2.5 rounded-xl border border-line-subtle bg-surface-subtle p-3.5"
                  >
                    <HiOutlineCheckCircle className="text-brand-600 text-lg shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-ink-secondary leading-snug">
                      {req}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tombol CTA PPDB */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={waDaftarUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm px-5 py-3 shadow-sm transition active:scale-95"
              >
                <HiOutlineChatBubbleLeftRight className="text-lg shrink-0" />
                {config.cta.registerLabel}
              </a>
              <a
                href={waBrosurUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-line-brand bg-brand-50 hover:bg-brand-100 text-brand-800 font-bold text-xs sm:text-sm px-5 py-3 transition active:scale-95"
              >
                <HiOutlineDocumentArrowDown className="text-lg shrink-0" />
                {config.cta.brochureLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
