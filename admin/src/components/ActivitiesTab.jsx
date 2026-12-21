import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi2";
import { inputClass, fileInputClass } from "../styles";

export default function ActivitiesTab({
  activities,
  onChange,
  onUpload,
  uploading,
}) {
  const updateItem = (id, field, value) => {
    onChange(
      activities.map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeItem = (id) => {
    onChange(activities.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([
      ...activities,
      { id: Date.now(), title: "", desc: "", image: "" },
    ]);
  };

  return (
    <div className="space-y-4">
      {activities.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
        >
          <div className="flex justify-between items-center gap-2">
            <span className="text-xs font-bold text-emerald-700">
              {item.title || "Kegiatan Baru"}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
            >
              <HiOutlineTrash /> Hapus
            </button>
          </div>
          <input
            className={inputClass}
            placeholder="Judul Kegiatan"
            value={item.title}
            onChange={(e) => updateItem(item.id, "title", e.target.value)}
          />
          <textarea
            rows={2}
            className={inputClass}
            placeholder="Keterangan singkat..."
            value={item.desc}
            onChange={(e) => updateItem(item.id, "desc", e.target.value)}
          />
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
                  onUpload(file, "activities", (url) =>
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
              className="h-28 w-44 rounded-lg object-cover border border-slate-200"
            />
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={addItem}
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
      >
        <HiOutlinePlus /> Tambah Kegiatan
      </button>
    </div>
  );
}
