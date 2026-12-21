import { useEffect, useRef, useState } from "react";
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

const SITE_DATA_CACHE_KEY = "mts_site_data_cache";
const AUTO_REFRESH_INTERVAL_MS = 10_000;

const readCache = () => {
  try {
    const raw = localStorage.getItem(SITE_DATA_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function App() {
  const [siteData, setSiteData] = useState(() => readCache());
  const [loading, setLoading] = useState(() => !readCache());
  const [error, setError] = useState("");
  const lastJsonRef = useRef(siteData ? JSON.stringify(siteData) : "");

  useEffect(() => {
    let isMounted = true;

    const loadSiteData = async () => {
      try {
        const res = await fetchSiteData();
        if (!isMounted) return;

        const nextJson = JSON.stringify(res);
        if (nextJson !== lastJsonRef.current) {
          lastJsonRef.current = nextJson;
          setSiteData(res);
          localStorage.setItem(SITE_DATA_CACHE_KEY, nextJson);
        }
        setError("");
      } catch (err) {
        if (!isMounted) return;
        if (!lastJsonRef.current) {
          setError(err.message);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadSiteData();
    const interval = setInterval(loadSiteData, AUTO_REFRESH_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const hasData = Boolean(siteData);

  // Smooth Scroll Lenis + GSAP ScrollTrigger
  useEffect(() => {
    if (!hasData) return;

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
  }, [hasData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-base text-ink-primary flex items-center justify-center text-sm">
        Memuat website...
      </div>
    );
  }

  if (error && !siteData) {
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
