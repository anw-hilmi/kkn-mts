import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineArrowUp,
} from "react-icons/hi2";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";
import {
  FOOTER_CONFIG,
  SCHOOL_INFO,
  SOCIAL_CHANNELS,
} from "../data/schoolData";

const SOCIAL_ICON_MAP = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  tiktok: FaTiktok,
};

export default function Footer({
  schoolInfo = SCHOOL_INFO,
  config = FOOTER_CONFIG,
  socialLinks = SOCIAL_CHANNELS,
}) {
  const waDigits = (
    schoolInfo.whatsapp ||
    schoolInfo.whatsappDisplay ||
    ""
  ).replace(/\D/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits.startsWith("0") ? `62${waDigits.slice(1)}` : waDigits}`
    : "#";

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-950 text-white border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 space-y-8">
        {/* Grid 2 Kolom Seimbang */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Kolom Kiri: Identitas Brand & Sosial Media */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={config.logoPath}
                alt={`Logo ${schoolInfo.name}`}
                className="w-11 h-11 object-contain shrink-0"
              />
              <div>
                <p className="font-extrabold text-base sm:text-lg tracking-tight text-white">
                  {schoolInfo.name}
                </p>
                <p className="text-xs font-medium text-brand-300">
                  {schoolInfo.accreditation} • NPSN {schoolInfo.npsn}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-200/90 leading-relaxed max-w-md">
              {schoolInfo.tagline}. {config.descriptionSuffix}
            </p>

            {/* Ikon Media Sosial */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((soc) => {
                const Icon = SOCIAL_ICON_MAP[soc.iconName];
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={soc.name}
                    className="w-10 h-10 rounded-xl border border-brand-800 bg-brand-900 hover:bg-brand-600 hover:border-brand-500 text-brand-200 hover:text-white flex items-center justify-center transition active:scale-95"
                  >
                    {Icon && <Icon className="text-base" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Kolom Kanan: Sekretariat & Kontak */}
          <div className="space-y-3.5 md:justify-self-end md:max-w-sm w-full">
            <h4 className="text-xs font-bold tracking-widest uppercase text-brand-300">
              {config.secretariatTitle}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-brand-100/90">
              <li className="flex items-start gap-3">
                <HiOutlineMapPin className="text-brand-400 text-lg shrink-0 mt-0.5" />
                <span className="leading-relaxed">{schoolInfo.address}</span>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-10 inline-flex items-center gap-3 hover:text-brand-300 transition active:opacity-75"
                >
                  <HiOutlinePhone className="text-brand-400 text-lg shrink-0" />
                  <span>
                    {schoolInfo.whatsappDisplay} {config.waSuffix}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${schoolInfo.email}`}
                  className="min-h-10 inline-flex items-center gap-3 hover:text-brand-300 transition break-all active:opacity-75"
                >
                  <HiOutlineEnvelope className="text-brand-400 text-lg shrink-0" />
                  <span>{schoolInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Tombol Kembali ke Atas */}
        <div className="pt-6 border-t border-brand-900 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 text-xs text-brand-300">
          <p className="text-center sm:text-left">
            © {config.copyrightYear} {schoolInfo.fullName}.{" "}
            {config.copyrightSuffix}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={config.backToTopLabel}
            className="min-h-9 inline-flex items-center gap-1.5 rounded-xl border border-brand-800 bg-brand-900 hover:bg-brand-800 text-brand-200 hover:text-white px-3.5 py-1.5 transition active:scale-95 cursor-pointer shrink-0"
          >
            <HiOutlineArrowUp className="text-sm" />
            <span>{config.backToTopLabel}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
