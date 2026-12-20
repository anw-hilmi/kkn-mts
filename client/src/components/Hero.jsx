import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import {
  HiOutlineArrowRight,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import { HERO_CONFIG, SCHOOL_INFO } from "../data/schoolData";

export default function Hero({
  schoolInfo = SCHOOL_INFO,
  config = HERO_CONFIG,
}) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const waDigits = (
    schoolInfo.whatsapp ||
    schoolInfo.whatsappDisplay ||
    ""
  ).replace(/\D/g, "");
  const normalizedWa = waDigits.startsWith("0")
    ? `62${waDigits.slice(1)}`
    : waDigits;
  const waMessage = config.secondaryCta.waMessageTemplate.replace(
    "{schoolName}",
    schoolInfo.name,
  );
  const waUrl = `https://wa.me/${normalizedWa}?text=${encodeURIComponent(
    waMessage,
  )}`;

  const handleScrollTo = (e, href) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (window.lenis) {
      window.lenis.scrollTo(target, { offset: -72, duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-surface-base py-16 sm:py-24 lg:py-32"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        <h1 className="hero-stagger text-3xl sm:text-5xl lg:text-6xl font-extrabold text-ink-primary leading-[1.15] tracking-tight">
          {config.titlePrefix}{" "}
          <span className="text-brand-700">{config.titleHighlight}</span>
          {config.titleSuffix}
        </h1>

        <p className="hero-stagger text-sm sm:text-lg text-ink-secondary leading-relaxed max-w-2xl mx-auto">
          {config.subtitle}
        </p>

        {/* Tombol CTA */}
        <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={config.primaryCta.href}
            onClick={(e) => handleScrollTo(e, config.primaryCta.href)}
            className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm sm:text-base px-7 py-3.5 shadow-md shadow-brand-600/20 transition"
          >
            {config.primaryCta.label} <HiOutlineArrowRight />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-line-subtle bg-surface-base hover:bg-brand-50 hover:border-brand-300 text-ink-primary font-semibold text-sm sm:text-base px-7 py-3.5 transition"
          >
            <HiOutlineChatBubbleLeftRight className="text-brand-600 text-lg shrink-0" />
            {config.secondaryCta.label}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
