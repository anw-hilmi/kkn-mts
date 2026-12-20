import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  HiOutlineChevronDown,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import { FAQ_CONFIG, FAQ_DATA, SCHOOL_INFO } from "../data/schoolData";

export default function FaqSection({
  faqs = FAQ_DATA,
  schoolInfo = SCHOOL_INFO,
  config = FAQ_CONFIG,
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const waDigits = (
    schoolInfo.whatsapp ||
    schoolInfo.whatsappDisplay ||
    ""
  ).replace(/\D/g, "");
  const normalizedWa = waDigits.startsWith("0")
    ? `62${waDigits.slice(1)}`
    : waDigits;
  const waUrl = `https://wa.me/${normalizedWa}?text=${encodeURIComponent(
    config.helpCard.waMessage,
  )}`;

  return (
    <section
      id="faq"
      className="py-12 sm:py-16 lg:py-24 bg-surface-subtle border-b border-line-subtle"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
            {config.title}
          </h2>
          <p className="text-xs sm:text-base text-ink-muted">
            {config.subtitle}
          </p>
        </div>

        {/* Daftar Akordeon FAQ */}
        <div className="space-y-3 sm:space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-brand-400 bg-surface-base shadow-md shadow-brand-900/5"
                    : "border-line-subtle bg-surface-base hover:border-brand-200"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(idx)}
                  className="w-full min-h-14 px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3.5 text-left cursor-pointer active:opacity-80"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0">
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center shrink-0 transition ${
                        isOpen
                          ? "bg-brand-600 text-white"
                          : "bg-brand-50 text-brand-700"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-ink-primary leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition ${
                      isOpen
                        ? "bg-brand-50 text-brand-700"
                        : "bg-surface-muted text-ink-muted"
                    }`}
                  >
                    <HiOutlineChevronDown className="text-lg" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 pl-14 sm:pl-[4.25rem]">
                        <div className="pt-3 border-t border-line-subtle text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Kartu Bantuan Lanjutan */}
        <div className="rounded-2xl border border-line-brand bg-surface-tint p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-bold text-sm sm:text-base text-ink-primary">
              {config.helpCard.title}
            </p>
            <p className="text-xs sm:text-sm text-ink-muted">
              {config.helpCard.subtitle}
            </p>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm px-5 py-3 shadow-xs shrink-0 transition active:scale-95"
          >
            <HiOutlineChatBubbleLeftRight className="text-base" />
            {config.helpCard.buttonLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
