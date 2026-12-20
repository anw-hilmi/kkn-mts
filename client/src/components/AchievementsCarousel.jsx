import { useEffect, useRef, useState } from "react";
import {
  HiOutlineTrophy,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi2";
import { ACHIEVEMENTS_CONFIG, ACHIEVEMENTS_DATA } from "../data/schoolData";

export default function AchievementsCarousel({
  achievements = ACHIEVEMENTS_DATA,
  config = ACHIEVEMENTS_CONFIG,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const total = achievements.length;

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

  // Posisi 3D Coverflow
  const getCoverflowStyle = (index) => {
    let offset = index - activeIndex;
    if (offset > Math.floor(total / 2)) offset -= total;
    if (offset < -Math.floor(total / 2)) offset += total;

    const abs = Math.abs(offset);
    if (abs > 2) {
      return {
        transform: `translate3d(${offset > 0 ? 130 : -130}%, 0, -320px) rotateY(${
          offset > 0 ? -45 : 45
        }deg) scale(0.6)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: "none",
      };
    }

    const translateX = offset * 52;
    const translateZ = -abs * 140;
    const rotateY = offset === 0 ? 0 : offset > 0 ? -26 : 26;
    const scale = 1 - abs * 0.14;
    const opacity = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.42;

    return {
      transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: 30 - abs * 10,
      pointerEvents: "auto",
    };
  };

  return (
    <section
      id="prestasi"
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

        {/* Stage 3D Coverflow */}
        <div
          className="relative flex items-center justify-center h-[360px] sm:h-[420px] lg:h-[440px] touch-pan-y"
          style={{ perspective: "1200px" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {achievements.map((item, index) => {
            const style = getCoverflowStyle(index);
            const isActive = index === activeIndex;
            const slideNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(index)}
                style={{
                  position: "absolute",
                  transform: style.transform,
                  opacity: style.opacity,
                  zIndex: style.zIndex,
                  pointerEvents: style.pointerEvents,
                  transformStyle: "preserve-3d",
                  transition:
                    "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease",
                }}
                className={`w-[230px] sm:w-[270px] lg:w-[295px] h-[320px] sm:h-[370px] lg:h-[395px] rounded-2xl overflow-hidden cursor-pointer border bg-brand-950 select-none ${
                  isActive
                    ? "border-brand-400 shadow-2xl shadow-brand-950/30"
                    : "border-brand-900/60 shadow-lg"
                }`}
              >
                {/* Foto Full Card */}
                <img
                  src={item.image}
                  alt={item.studentName}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover"
                />

                {/* Overlay Gelap Bawah untuk Keterbacaan */}
                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/15" />

                {/* Badge Medali Kanan Atas */}
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-accent-gold-soft/95 border border-accent-gold/40 px-2.5 py-1 text-[11px] font-bold text-amber-900 shadow-xs">
                  <HiOutlineTrophy className="text-accent-gold text-xs" />
                  {item.medal}
                </span>

                {/* Angka Besar + Info Ringkas Kiri Bawah */}
                <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-end justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-300 truncate">
                      {item.category} • {item.year}
                    </p>
                    <h3 className="text-sm sm:text-base font-bold leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-white/80 truncate">
                      {item.studentName} ({item.studentClass})
                    </p>
                  </div>
                  <span className="text-4xl sm:text-5xl font-black leading-none tracking-tighter text-white/95 shrink-0">
                    {slideNumber}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Kontrol Navigasi (Panah + Pagination Dots) */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Prestasi Sebelumnya"
            className="w-10 h-10 rounded-full border border-line-subtle bg-surface-base hover:bg-brand-50 hover:border-brand-300 text-ink-primary flex items-center justify-center transition cursor-pointer"
          >
            <HiOutlineChevronLeft className="text-lg" />
          </button>

          <div className="flex items-center gap-2">
            {achievements.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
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
            aria-label="Prestasi Berikutnya"
            className="w-10 h-10 rounded-full bg-brand-700 hover:bg-brand-800 text-white flex items-center justify-center shadow-sm transition cursor-pointer"
          >
            <HiOutlineChevronRight className="text-lg" />
          </button>
        </div>
      </div>
    </section>
  );
}
