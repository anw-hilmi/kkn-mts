import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi2";
import { inputClass } from "../styles";

export default function ProfileTab({ profile, onChange }) {
  const updateField = (field, value) => {
    onChange({ ...profile, [field]: value });
  };

  const updateMission = (index, value) => {
    updateField(
      "missions",
      profile.missions.map((m, i) => (i === index ? value : m)),
    );
  };

  const addMission = () => {
    updateField("missions", [...profile.missions, ""]);
  };

  const removeMission = (index) => {
    updateField(
      "missions",
      profile.missions.filter((_, i) => i !== index),
    );
  };

  return (
    <div className="space-y-5">
      <div className="space-y-4">
        <h2 className="text-sm font-extrabold text-slate-800">
          Visi & Misi Madrasah
        </h2>
        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-slate-600">Visi</span>
          <textarea
            rows={2}
            className={inputClass}
            value={profile.visionQuote}
            onChange={(e) => updateField("visionQuote", e.target.value)}
          />
        </label>

        <div className="space-y-2.5">
          <span className="text-xs font-bold text-slate-600">
            Misi Madrasah
          </span>
          {profile.missions.map((mission, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                className={inputClass}
                placeholder={`Misi ke-${index + 1}`}
                value={mission}
                onChange={(e) => updateMission(index, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeMission(index)}
                aria-label="Hapus misi"
                className="p-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition cursor-pointer shrink-0"
              >
                <HiOutlineTrash className="text-base" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addMission}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3.5 py-2 text-xs font-bold cursor-pointer"
          >
            <HiOutlinePlus /> Tambah Misi
          </button>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-200">
        <h2 className="text-sm font-extrabold text-slate-800">
          Identitas & Legalitas Resmi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: "fullName", label: "Nama Satuan Pendidikan" },
            { key: "npsn", label: "NPSN" },
            { key: "status", label: "Status Madrasah" },
            { key: "foundation", label: "Yayasan Penyelenggara" },
            { key: "accreditation", label: "Akreditasi" },
            {
              key: "accreditationBadge",
              label: "Badge Akreditasi (mis: A / B / C)",
            },
          ].map(({ key, label }) => (
            <label key={key} className="space-y-1.5">
              <span className="text-xs font-bold text-slate-600">{label}</span>
              <input
                className={inputClass}
                value={profile[key]}
                onChange={(e) => updateField(key, e.target.value)}
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
