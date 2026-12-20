import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";
import { ACTIVITIES_CONFIG, ACTIVITIES_DATA } from "../data/schoolData";

export default function ActivitiesCarousel({
  activities = ACTIVITIES_DATA,
  config = ACTIVITIES_CONFIG,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const total = activities.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Autoplay mengambil durasi dari config (berhenti saat hover)
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, config.autoplayMs);
    return () => clearInterval(timer);
  }, [isPaused, total, config.autoplayMs]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    else if (diff < -50) prevSlide();
  };

  const getCardStyle = (index) => {
    let offset = index - activeIndex;
    if (offset > Math.floor(total / 2)) offset -= total;
    if (offset < -Math.floor(total / 2)) offset += total;

    if (offset === 0) {
      return {
        transform: "translate3d(0%, 0, 0) rotateY(0deg) scale(1)",
        opacity: 1,
        zIndex: 30,
        pointerEvents: "auto",
      };
    }
    if (offset === -1) {
      return {
        transform: "translate3d(-62%, 0, -120px) rotateY(32deg) scale(0.75)",
        opacity: 0.45,
        zIndex: 20,
        pointerEvents: "auto",
      };
    }
    if (offset === 1) {
      return {
        transform: "translate3d(62%, 0, -120px) rotateY(-32deg) scale(0.75)",
        opacity: 0.45,
        zIndex: 20,
        pointerEvents: "auto",
      };
    }
    return {
      transform: `translate3d(${offset > 0 ? 110 : -110}%, 0, -200px) rotateY(${
        offset > 0 ? -45 : 45
      }deg) scale(0.5)`,
      opacity: 0,
      zIndex: 10,
      pointerEvents: "none",
    };
  };

  return (
    <section
      id="program"
      className="py-14 sm:py-16 lg:py-24 bg-surface-base overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-ink-primary tracking-tight">
            {config.title}
          </h2>
          <p className="text-xs sm:text-base text-ink-muted">
            {config.subtitle}
          </p>
        </div>

        {/* 3D Carousel Stage */}
        <div
          className="relative flex items-center justify-center h-[390px] sm:h-[440px] touch-pan-y"
          style={{ perspective: "1200px" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {activities.map((item, index) => {
            const style = getCardStyle(index);
            const isActive = index === activeIndex;

            return (
              <motion.article
                key={item.id}
                onClick={() => setActiveIndex(index)}
                animate={{
                  opacity: style.opacity,
                }}
                style={{
                  position: "absolute",
                  transform: style.transform,
                  zIndex: style.zIndex,
                  pointerEvents: style.pointerEvents,
                  transformStyle: "preserve-3d",
                  transition:
                    "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease",
                }}
                className={`w-[260px] sm:w-[310px] lg:w-[340px] rounded-2xl overflow-hidden bg-surface-base border transition-shadow cursor-pointer select-none ${
                  isActive
                    ? "border-brand-300 shadow-2xl shadow-brand-950/15"
                    : "border-line-subtle shadow-md"
                }`}
              >
                {/* Foto Kegiatan */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-brand-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-lg bg-brand-700 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-white">
                    {item.badge}
                  </span>
                </div>

                {/* Deskripsi Bawah */}
                <div className="p-4 sm:p-5 space-y-1.5 bg-surface-base">
                  <h4 className="text-base sm:text-lg font-bold text-ink-primary leading-snug line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-muted line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Kontrol Navigasi (Panah + Dots) */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevSlide}
            aria-label={config.ariaLabels.prev}
            className="w-10 h-10 rounded-full border border-line-subtle bg-surface-base hover:bg-brand-50 hover:border-brand-300 text-ink-primary flex items-center justify-center transition active:scale-95 cursor-pointer"
          >
            <HiOutlineChevronLeft className="text-lg" />
          </button>

          <div className="flex items-center gap-2">
            {activities.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${config.ariaLabels.slidePrefix} ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? "w-7 bg-brand-600"
                    : "w-2.5 bg-line-subtle hover:bg-brand-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label={config.ariaLabels.next}
            className="w-10 h-10 rounded-full bg-brand-700 hover:bg-brand-800 text-white flex items-center justify-center shadow-sm transition active:scale-95 cursor-pointer"
          >
            <HiOutlineChevronRight className="text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
}
