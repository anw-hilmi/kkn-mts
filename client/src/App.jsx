import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SCHOOL_INFO } from "./data/schoolData";
import { fetchSiteData } from "./services/api";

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

export default function App() {
  const [siteData, setSiteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSiteData()
      .then((res) => setSiteData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Smooth Scroll Lenis + GSAP ScrollTrigger
  useEffect(() => {
    if (!siteData) return;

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
  }, [siteData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-base text-ink-primary flex items-center justify-center text-sm">
        Memuat website...
      </div>
    );
  }

  if (error || !siteData) {
    return (
      <div className="min-h-screen bg-surface-base text-red-600 flex items-center justify-center p-4 text-sm">
        {error || "Gagal memuat data website."}
      </div>
    );
  }

  const schoolInfo = {
    ...SCHOOL_INFO,
    ...siteData.profile,
    ...siteData.contact,
  };

  const statsArray = [
    {
      id: 1,
      value: siteData.stats.students,
      suffix: "",
      label: "Siswa Aktif",
      iconName: "students",
    },
    {
      id: 2,
      value: siteData.stats.teachers,
      suffix: "",
      label: "Guru",
      iconName: "teachers",
    },
    {
      id: 3,
      value: siteData.stats.classes,
      suffix: "",
      label: "Rombongan Belajar",
      iconName: "classes",
    },
  ];

  return (
    <div className="min-h-screen bg-surface-base text-ink-primary">
      <Navbar schoolInfo={schoolInfo} />
      <main>
        <Hero schoolInfo={schoolInfo} />
        <ScrollReveal>
          <StatsSection stats={statsArray} />
        </ScrollReveal>
        <ScrollReveal>
          <ProfileSection schoolInfo={schoolInfo} />
        </ScrollReveal>
        <ScrollReveal>
          <ActivitiesCarousel activities={siteData.activities} />
        </ScrollReveal>
        <ScrollReveal>
          <AchievementsCarousel achievements={siteData.achievements} />
        </ScrollReveal>
        <ScrollReveal>
          <PpdbSection schoolInfo={schoolInfo} spmb={siteData.spmb} />
        </ScrollReveal>
        <ScrollReveal>
          <FaqSection faqs={siteData.faqs} schoolInfo={schoolInfo} />
        </ScrollReveal>
        <ScrollReveal>
          <ContactSection schoolInfo={schoolInfo} />
        </ScrollReveal>
      </main>
      <Footer schoolInfo={schoolInfo} />
      <FloatingWhatsApp schoolInfo={schoolInfo} />
    </div>
  );
}
