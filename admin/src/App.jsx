import { useEffect, useState } from "react";
import {
  HiOutlineChartBar,
  HiOutlineBuildingLibrary,
  HiOutlineMegaphone,
  HiOutlinePhoto,
  HiOutlineTrophy,
  HiOutlineQuestionMarkCircle,
  HiOutlinePhone,
  HiOutlineCheck,
} from "react-icons/hi2";
import { getSiteData, saveSiteData, uploadMedia } from "./services/api";
import ProfileTab from "./components/ProfileTab";
import StatsTab from "./components/StatsTab";
import SpmbTab from "./components/SpmbTab";
import ActivitiesTab from "./components/ActivitiesTab";
import AchievementsTab from "./components/AchievementsTab";
import FaqsTab from "./components/FaqsTab";
import ContactTab from "./components/ContactTab";

const TABS = [
  {
    id: "profile",
    label: "Profil & Visi Misi",
    icon: HiOutlineBuildingLibrary,
  },
  { id: "stats", label: "Statistik", icon: HiOutlineChartBar },
  { id: "spmb", label: "SPMB", icon: HiOutlineMegaphone },
  { id: "activities", label: "Kegiatan", icon: HiOutlinePhoto },
  { id: "achievements", label: "Prestasi", icon: HiOutlineTrophy },
  { id: "faqs", label: "FAQ", icon: HiOutlineQuestionMarkCircle },
  { id: "contact", label: "Kontak", icon: HiOutlinePhone },
];

export default function App() {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const showStatus = (type, text) => {
    setStatusMsg({ type, text });
    if (type === "success") {
      setTimeout(() => setStatusMsg({ type: "", text: "" }), 2500);
    }
  };

  useEffect(() => {
    getSiteData()
      .then((res) => setData(res))
      .catch((err) => showStatus("error", err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);
      await saveSiteData(data);
      const refreshed = await getSiteData();
      setData(refreshed);
      showStatus("success", "Perubahan tersimpan");
    } catch (err) {
      showStatus("error", err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (file, folder, onSuccess) => {
    try {
      setUploading(true);
      const url = await uploadMedia(file, folder);
      onSuccess(url);
      showStatus("success", "Gambar berhasil diupload (jangan lupa Simpan)");
    } catch (err) {
      showStatus("error", err.message);
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-600">
        Memuat data website...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 text-sm text-red-600">
        {statusMsg.text || "Gagal terhubung ke server."}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-extrabold">
              Admin Panel — MTs. Assya&apos;diyah
            </h1>
            <p className="text-xs text-slate-500">
              {uploading
                ? "Mengupload gambar..."
                : "Terhubung ke database & Supabase Storage"}
            </p>
          </div>
          <button
            type="button"
            disabled={saving || uploading}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            {saving ? (
              "Menyimpan..."
            ) : statusMsg.type === "success" ? (
              <>
                <HiOutlineCheck className="text-base" /> Tersimpan
              </>
            ) : (
              "Simpan Perubahan"
            )}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {statusMsg.text && (
          <div
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border ${
              statusMsg.type === "error"
                ? "bg-red-50 border-red-200 text-red-700"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <nav className="flex gap-2 overflow-x-auto pb-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                activeTab === id
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-white text-slate-700 border-slate-200 hover:border-emerald-300"
              }`}
            >
              <Icon className="text-base" />
              {label}
            </button>
          ))}
        </nav>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
          {activeTab === "profile" && (
            <ProfileTab
              profile={data.profile}
              onChange={(profile) => setData((prev) => ({ ...prev, profile }))}
            />
          )}
          {activeTab === "stats" && (
            <StatsTab
              stats={data.stats}
              onChange={(stats) => setData((prev) => ({ ...prev, stats }))}
            />
          )}
          {activeTab === "spmb" && (
            <SpmbTab
              spmb={data.spmb}
              onChange={(spmb) => setData((prev) => ({ ...prev, spmb }))}
              onUpload={handleUpload}
              uploading={uploading}
            />
          )}
          {activeTab === "activities" && (
            <ActivitiesTab
              activities={data.activities}
              onChange={(activities) =>
                setData((prev) => ({ ...prev, activities }))
              }
              onUpload={handleUpload}
              uploading={uploading}
            />
          )}
          {activeTab === "achievements" && (
            <AchievementsTab
              achievements={data.achievements}
              onChange={(achievements) =>
                setData((prev) => ({ ...prev, achievements }))
              }
              onUpload={handleUpload}
              uploading={uploading}
            />
          )}
          {activeTab === "faqs" && (
            <FaqsTab
              faqs={data.faqs}
              onChange={(faqs) => setData((prev) => ({ ...prev, faqs }))}
            />
          )}
          {activeTab === "contact" && (
            <ContactTab
              contact={data.contact}
              onChange={(contact) => setData((prev) => ({ ...prev, contact }))}
            />
          )}
        </section>
      </main>
    </div>
  );
}
