import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  SCHOOL_INFO,
  STATS_DATA,
  ADAB_VALUES,
  ACTIVITIES_DATA,
  ACHIEVEMENTS_DATA,
  PPDB_STEPS,
  PPDB_WAVES,
  PPDB_REQUIREMENTS,
  FAQ_DATA,
} from "./data/schoolData";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import ProfileSection from "./components/ProfileSection";
import ActivitiesCarousel from "./components/ActivitiesCarousel";
import AchievementsCarousel from "./components/AchievementsCarousel";
import PpdbSection from "./components/PpdbSection";
import FaqSection from "./components/FaqSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import ScrollReveal from "./components/ScrollReveal";

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = "sit_alhikmah_site_data_v1";

const DEFAULT_SITE_DATA = {
  schoolInfo: SCHOOL_INFO,
  stats: STATS_DATA,
  adabValues: ADAB_VALUES,
  activities: ACTIVITIES_DATA,
  achievements: ACHIEVEMENTS_DATA,
  ppdbSteps: PPDB_STEPS,
  ppdbWaves: PPDB_WAVES,
  ppdbRequirements: PPDB_REQUIREMENTS,
  faqs: FAQ_DATA,
};

export default function App() {
  // 1. Inisialisasi state dari localStorage (fallback ke DEFAULT_SITE_DATA)
  const [siteData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? { ...DEFAULT_SITE_DATA, ...JSON.parse(saved) }
        : DEFAULT_SITE_DATA;
    } catch {
      return DEFAULT_SITE_DATA;
    }
  });

  // 2. Sinkronisasi otomatis ke localStorage setiap kali siteData berubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    } catch (error) {
      console.error("Gagal menyimpan ke localStorage:", error);
    }
  }, [siteData]);

  // 3. Smooth Scroll Lenis + GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    window.lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  return (
    <div className="min-h-screen bg-surface-base text-ink-primary">
      <Navbar schoolInfo={siteData.schoolInfo} />
      <main>
        <Hero schoolInfo={siteData.schoolInfo} />
        <ScrollReveal>
          <StatsSection stats={siteData.stats} />
        </ScrollReveal>
        <ScrollReveal>
          <ProfileSection
            schoolInfo={siteData.schoolInfo}
            adabValues={siteData.adabValues}
          />
        </ScrollReveal>
        <ScrollReveal>
          <ActivitiesCarousel activities={siteData.activities} />
        </ScrollReveal>
        <ScrollReveal>
          <AchievementsCarousel achievements={siteData.achievements} />
        </ScrollReveal>
        <ScrollReveal>
          <PpdbSection
            schoolInfo={siteData.schoolInfo}
            steps={siteData.ppdbSteps}
            waves={siteData.ppdbWaves}
            requirements={siteData.ppdbRequirements}
          />
        </ScrollReveal>
        <ScrollReveal>
          <FaqSection faqs={siteData.faqs} schoolInfo={siteData.schoolInfo} />
        </ScrollReveal>
        <ScrollReveal>
          <ContactSection schoolInfo={siteData.schoolInfo} />
        </ScrollReveal>
      </main>
      <Footer schoolInfo={siteData.schoolInfo} />
      <FloatingWhatsApp schoolInfo={siteData.schoolInfo} />
    </div>
  );
}
