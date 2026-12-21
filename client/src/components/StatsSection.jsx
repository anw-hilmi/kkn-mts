import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import {
  HiOutlineUsers,
  HiOutlineUserGroup,
  HiOutlineSquares2X2,
  HiOutlineCheckBadge,
} from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  students: HiOutlineUsers,
  teachers: HiOutlineUserGroup,
  classes: HiOutlineSquares2X2,
  certified: HiOutlineCheckBadge,
};

export default function StatsSection({ stats = [] }) {
  const sectionRef = useRef(null);

  const visibleStats = stats.filter(
    (item) =>
      item.iconName !== "certified" &&
      !item.label?.toLowerCase().includes("s1") &&
      !item.label?.toLowerCase().includes("s2"),
  );

  useEffect(() => {
    if (!visibleStats.length) return;

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray(".stat-number");
      counters.forEach((el) => {
        const targetVal = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: targetVal,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(proxy.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [visibleStats.length]);

  if (!visibleStats.length) return null;

  return (
    <section ref={sectionRef} className="py-10 sm:py-12 bg-surface-base">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6">
          {visibleStats.map((item, idx) => {
            const IconComponent =
              ICON_MAP[item.iconName] || HiOutlineCheckBadge;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: "easeOut",
                }}
                className="rounded-xl sm:rounded-2xl border border-line-subtle bg-surface-base p-3 sm:p-5 lg:p-6 text-center shadow-xs hover:border-brand-300 hover:shadow-md transition"
              >
                <div className="w-8 h-8 sm:w-11 sm:h-11 mx-auto mb-2 sm:mb-3 rounded-lg sm:rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-base sm:text-xl">
                  <IconComponent />
                </div>
                <p
                  className="stat-number text-xl sm:text-3xl lg:text-4xl font-extrabold text-ink-primary tracking-tight"
                  data-target={item.value}
                  data-suffix={item.suffix}
                >
                  0{item.suffix}
                </p>
                <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs lg:text-sm font-medium text-ink-muted leading-tight">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
