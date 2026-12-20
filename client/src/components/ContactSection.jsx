import { useState } from "react";
import {
  HiOutlineMapPin,
  HiOutlineClock,
  HiOutlinePhone,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import {
  CONTACT_CONFIG,
  SCHOOL_INFO,
  SOCIAL_CHANNELS,
} from "../data/schoolData";

const SOCIAL_ICON_MAP = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  tiktok: FaTiktok,
};

export default function ContactSection({
  schoolInfo = SCHOOL_INFO,
  config = CONTACT_CONFIG,
  socialChannels = SOCIAL_CHANNELS,
}) {
  const [copied, setCopied] = useState(false);
  const waDigits = (schoolInfo.whatsappDisplay || "").replace(/\D/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits.startsWith("0") ? `62${waDigits.slice(1)}` : waDigits}`
    : "#";

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(schoolInfo.whatsappDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontak" className="py-12 sm:py-16 lg:py-24 bg-surface-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-brand-700">
            {config.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
            {config.title}
          </h2>
          <p className="text-xs sm:text-base text-ink-muted">
            {config.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
          {/* Kolom Kiri: Sekretariat & Media Sosial */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-5 sm:p-7 shadow-xs space-y-5">
              <h3 className="text-base sm:text-lg font-bold text-ink-primary">
                {config.secretariatTitle}
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                    <HiOutlineMapPin className="text-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-ink-primary text-xs sm:text-sm">
                      {config.labels.address}
                    </p>
                    <p className="text-xs text-ink-muted leading-relaxed mt-0.5">
                      {schoolInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                    <HiOutlineClock className="text-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-ink-primary text-xs sm:text-sm">
                      {config.labels.hours}
                    </p>
                    {config.operatingHours.map((line, idx) => (
                      <p
                        key={line}
                        className={`text-xs text-ink-muted ${idx === 0 ? "mt-0.5" : ""}`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                    <HiOutlinePhone className="text-lg" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="font-bold text-ink-primary text-xs sm:text-sm">
                      {config.labels.phoneEmail}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {config.labels.waAdmin}:{" "}
                      <strong className="text-ink-primary">
                        {schoolInfo.whatsappDisplay}
                      </strong>
                    </p>
                    <a
                      href={`mailto:${schoolInfo.email}`}
                      className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-brand-700 break-all"
                    >
                      <HiOutlineEnvelope className="shrink-0" />
                      <strong className="text-ink-primary hover:text-brand-700">
                        {schoolInfo.email}
                      </strong>
                    </a>
                  </div>
                </div>
              </div>

              {/* Tombol Aksi Ramah Sentuh Mobile */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-accent-wa hover:bg-accent-wa-hover text-white text-xs sm:text-sm font-bold px-3 transition active:scale-95"
                >
                  <FaWhatsapp className="text-base shrink-0" />
                  <span>{config.labels.chatWa}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyWa}
                  className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-brand bg-brand-50 hover:bg-brand-100 text-brand-800 text-xs sm:text-sm font-semibold px-3 transition active:scale-95 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <HiOutlineCheck className="text-brand-700 text-base shrink-0" />
                      <span>{config.labels.copied}</span>
                    </>
                  ) : (
                    <>
                      <HiOutlineClipboardDocument className="text-base shrink-0" />
                      <span>{config.labels.copyNumber}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Kanal Media Sosial (Sejajar 3 Kolom di Semua Layar) */}
            <div className="rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-base p-4 sm:p-6 shadow-xs space-y-3.5">
              <h4 className="text-xs sm:text-sm font-bold text-ink-primary">
                {config.socialTitle}
              </h4>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {socialChannels.map((soc) => {
                  const Icon = SOCIAL_ICON_MAP[soc.iconName];
                  return (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col items-center justify-center text-center gap-1.5 rounded-xl sm:rounded-2xl border border-line-subtle bg-surface-subtle hover:border-brand-300 hover:bg-brand-50/60 p-3 min-h-[76px] transition active:scale-95"
                    >
                      <div className="w-8 h-8 rounded-lg bg-surface-base text-brand-700 flex items-center justify-center shadow-2xs shrink-0">
                        {Icon && <Icon className="text-base" />}
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-ink-primary truncate w-full">
                        {soc.name}
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Google Maps Embed */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl sm:rounded-3xl border border-line-subtle bg-surface-subtle p-2.5 sm:p-3 flex flex-col justify-between gap-3 shadow-xs">
              <div className="w-full h-60 sm:h-80 lg:h-[430px] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-muted">
                <iframe
                  title={`Lokasi ${schoolInfo.name}`}
                  src={schoolInfo.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-1 sm:px-2 pb-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                <span className="text-ink-muted leading-relaxed">
                  {config.mapsNote}
                </span>
                <a
                  href={schoolInfo.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-10 sm:min-h-0 inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-none bg-brand-700 sm:bg-transparent text-white sm:text-brand-700 font-bold px-4 sm:px-0 py-2 sm:py-0 sm:hover:underline shrink-0 active:scale-95 transition"
                >
                  {config.labels.openMaps} <HiOutlineArrowTopRightOnSquare />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
