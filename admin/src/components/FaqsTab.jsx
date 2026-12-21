import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi2";
import { inputClass } from "../styles";

export default function FaqsTab({ faqs, onChange }) {
  const updateItem = (id, field, value) => {
    onChange(
      faqs.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const removeItem = (id) => {
    onChange(faqs.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([...faqs, { id: Date.now(), question: "", answer: "" }]);
  };

  return (
    <div className="space-y-4">
      {faqs.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
        >
          <div className="flex justify-end">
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
            placeholder="Pertanyaan"
            value={item.question}
            onChange={(e) => updateItem(item.id, "question", e.target.value)}
          />
          <textarea
            rows={2}
            className={inputClass}
            placeholder="Jawaban"
            value={item.answer}
            onChange={(e) => updateItem(item.id, "answer", e.target.value)}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={addItem}
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
      >
        <HiOutlinePlus /> Tambah FAQ
      </button>
    </div>
  );
}
