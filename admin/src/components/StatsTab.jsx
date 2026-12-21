import { inputClass } from "../styles";

export default function StatsTab({ stats, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[
        { key: "students", label: "Siswa Aktif" },
        { key: "teachers", label: "Guru" },
        { key: "classes", label: "Rombongan Belajar" },
      ].map(({ key, label }) => (
        <label key={key} className="space-y-1.5">
          <span className="text-xs font-bold text-slate-600">{label}</span>
          <input
            type="number"
            min="0"
            className={inputClass}
            value={stats[key]}
            onChange={(e) =>
              onChange({ ...stats, [key]: Number(e.target.value) })
            }
          />
        </label>
      ))}
    </div>
  );
}
