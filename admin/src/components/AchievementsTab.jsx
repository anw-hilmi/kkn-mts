import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi2";
import { inputClass, fileInputClass } from "../styles";

export default function AchievementsTab({
  achievements,
  onChange,
  onUpload,
  uploading,
}) {
  const updateItem = (id, field, value) => {
    onChange(
      achievements.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeItem = (id) => {
    onChange(achievements.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([
      ...achievements,
      {
        id: Date.now(),
        medal: "",
        studentName: "",
        title: "",
        year: "",
        image: "",
      },
    ]);
  };

  return (
    <div className="space-y-4">
      {achievements.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
        >
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs font-bold text-emerald-700">
              {item.title || "Prestasi Baru"}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
            >
              <HiOutlineTrash /> Hapus
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              className={inputClass}
              placeholder="Judul Lomba / Prestasi"
              value={item.title}
              onChange={(e) => updateItem(item.id, "title", e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="Medali (mis: Juara 1 Provinsi)"
              value={item.medal}
              onChange={(e) => updateItem(item.id, "medal", e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="Nama Siswa / Tim"
              value={item.studentName}
              onChange={(e) =>
                updateItem(item.id, "studentName", e.target.value)
              }
            />
            <input
              className={inputClass}
              placeholder="Tahun (mis: Tahun 2026)"
              value={item.year}
              onChange={(e) => updateItem(item.id, "year", e.target.value)}
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <input
              className={inputClass}
              placeholder="URL foto..."
              value={item.image}
              onChange={(e) => updateItem(item.id, "image", e.target.value)}
            />
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              className={fileInputClass}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onUpload(file, "achievements", (url) =>
                    updateItem(item.id, "image", url),
                  );
                }
                e.target.value = "";
              }}
            />
          </div>
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              className="h-32 w-24 rounded-lg object-cover border border-slate-200"
            />
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={addItem}
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
      >
        <HiOutlinePlus /> Tambah Prestasi
      </button>
    </div>
  );
}
