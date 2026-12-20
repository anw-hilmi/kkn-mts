import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa6";
import { FLOATING_WA_CONFIG, SCHOOL_INFO } from "../data/schoolData";

export default function FloatingWhatsApp({
  schoolInfo = SCHOOL_INFO,
  config = FLOATING_WA_CONFIG,
}) {
  const waDigits = (
    schoolInfo.whatsapp ||
    schoolInfo.whatsappDisplay ||
    ""
  ).replace(/\D/g, "");
  const normalizedWa = waDigits.startsWith("0")
    ? `62${waDigits.slice(1)}`
    : waDigits;
  const waUrl = `https://wa.me/${normalizedWa}?text=${encodeURIComponent(
    config.message,
  )}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      aria-label={config.ariaLabel}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 min-h-12 min-w-12 inline-flex items-center justify-center gap-2.5 rounded-full bg-accent-wa hover:bg-accent-wa-hover text-white font-bold text-xs sm:text-sm p-3.5 sm:px-4 sm:py-3 shadow-lg transition"
    >
      <FaWhatsapp className="text-2xl shrink-0" />
      <span className="hidden sm:inline">{config.label}</span>
    </motion.a>
  );
}
