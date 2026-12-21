import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi2";
import { inputClass } from "../styles";

const toWaNumber = (display) => {
  const digits = display.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
};

export default function ContactTab({ contact, onChange }) {
  const updateOperatingHour = (index, value) => {
    onChange({
      ...contact,
      operatingHours: contact.operatingHours.map((h, i) =>
        i === index ? value : h,
      ),
    });
  };

  const addOperatingHour = () => {
    onChange({
      ...contact,
      operatingHours: [...contact.operatingHours, ""],
    });
  };

  const removeOperatingHour = (index) => {
    onChange({
      ...contact,
      operatingHours: contact.operatingHours.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5">
          <span className="text-xs font-bold text-slate-600">
            WA Admin (Tampilan)
          </span>
          <input
            className={inputClass}
            value={contact.whatsappDisplay}
            onChange={(e) =>
              onChange({
                ...contact,
                whatsappDisplay: e.target.value,
                whatsapp: toWaNumber(e.target.value),
              })
            }
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-bold text-slate-600">Email Resmi</span>
          <input
            type="email"
            className={inputClass}
            value={contact.email}
            onChange={(e) => onChange({ ...contact, email: e.target.value })}
          />
        </label>
      </div>

      <div className="space-y-2.5">
        <span className="text-xs font-bold text-slate-600">
          Jam Operasional
        </span>
        {contact.operatingHours.map((hour, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              className={inputClass}
              placeholder={`Jadwal ke-${index + 1} (mis: Senin – Kamis: 07.00 – 12.00 WIB)`}
              value={hour}
              onChange={(e) => updateOperatingHour(index, e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeOperatingHour(index)}
              aria-label="Hapus jadwal"
              className="p-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition cursor-pointer shrink-0"
            >
              <HiOutlineTrash className="text-base" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addOperatingHour}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-3.5 py-2 text-xs font-bold cursor-pointer"
        >
          <HiOutlinePlus /> Tambah Jam Operasional
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
        {["instagram", "facebook", "tiktok"].map((key) => (
          <label key={key} className="space-y-1.5">
            <span className="text-xs font-bold text-slate-600 capitalize">
              Link {key}
            </span>
            <input
              type="url"
              className={inputClass}
              value={contact.socials[key]}
              onChange={(e) =>
                onChange({
                  ...contact,
                  socials: { ...contact.socials, [key]: e.target.value },
                })
              }
            />
          </label>
        ))}
      </div>
    </div>
  );
}
