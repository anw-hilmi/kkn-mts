import { useEffect, useRef, useState } from "react";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { NAVBAR_CONFIG, SCHOOL_INFO } from "../data/schoolData";

export default function Navbar({
  schoolInfo = SCHOOL_INFO,
  config = NAVBAR_CONFIG,
}) {
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const isManualScroll = useRef(false);

  useEffect(() => {
    const sections = config.links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScroll.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [config.links]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;

    isManualScroll.current = true;
    setActiveId(href);

    if (window.lenis) {
      window.lenis.scrollTo(target, {
        offset: config.scrollOffset,
        duration: config.scrollDuration,
        onComplete: () => {
          isManualScroll.current = false;
        },
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        isManualScroll.current = false;
      }, 900);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId("");
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-base/95 backdrop-blur-sm border-b border-line-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#"
          onClick={handleLogoClick}
          className="flex items-center gap-3 min-w-0"
        >
          <img
            src={config.logoPath}
            alt={`Logo ${schoolInfo.name}`}
            className="w-10 h-10 object-contain shrink-0"
          />
          <div className="min-w-0">
            <p className="font-extrabold text-ink-primary text-sm sm:text-base leading-tight tracking-tight truncate">
              {schoolInfo.name}
            </p>
            <p className="text-[11px] font-medium text-brand-700 truncate">
              {schoolInfo.accreditation} • NPSN {schoolInfo.npsn}
            </p>
          </div>
        </a>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-6 shrink-0">
          {config.links.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm transition relative py-1 ${
                  isActive
                    ? "font-bold text-brand-700"
                    : "font-medium text-ink-secondary hover:text-brand-700"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-brand-600" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={config.toggleMenuAriaLabel}
          aria-expanded={mobileOpen}
          className="md:hidden w-10 h-10 rounded-xl border border-line-subtle flex items-center justify-center text-ink-primary shrink-0 cursor-pointer active:scale-95 transition"
        >
          {mobileOpen ? (
            <HiOutlineXMark className="text-xl" />
          ) : (
            <HiOutlineBars3 className="text-xl" />
          )}
        </button>
      </div>

      {/* Menu Dropdown Mobile */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-line-subtle bg-surface-base px-4 py-3 space-y-1">
          {config.links.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block min-h-11 rounded-xl px-4 py-2.5 text-sm transition active:scale-[0.99] ${
                  isActive
                    ? "bg-brand-50 font-bold text-brand-700"
                    : "font-medium text-ink-secondary hover:bg-surface-subtle"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
