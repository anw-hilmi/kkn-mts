import { inputClass, fileInputClass } from "../styles";

export default function SpmbTab({ spmb, onChange, onUpload, uploading }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5">
          <span className="text-xs font-bold text-slate-600">
            Tahun Ajaran (Badge)
          </span>
          <input
            className={inputClass}
            value={spmb.badge}
            onChange={(e) => onChange({ ...spmb, badge: e.target.value })}
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-bold text-slate-600">
            Link Daftar Online
          </span>
          <input
            type="url"
            className={inputClass}
            value={spmb.registrationUrl}
            onChange={(e) =>
              onChange({ ...spmb, registrationUrl: e.target.value })
            }
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-600">
          Gambar Brosur (A4 Landscape)
        </span>
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <input
            className={inputClass}
            placeholder="URL gambar brosur..."
            value={spmb.brochureImage}
            onChange={(e) =>
              onChange({ ...spmb, brochureImage: e.target.value })
            }
          />
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            className={fileInputClass}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onUpload(file, "spmb", (url) =>
                  onChange({ ...spmb, brochureImage: url }),
                );
              }
              e.target.value = "";
            }}
          />
        </div>
        {spmb.brochureImage && (
          <div className="w-full max-w-xl aspect-[297/210] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <img
              src={spmb.brochureImage}
              alt="Preview Brosur"
              className="w-full h-full object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
}
