import { useEffect, useState } from "react";
import { getCategories } from "../../api/categories.api";

export default function CategoryFilter({ selected, onSelect }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.categories))
      .catch(() => { });
  }, []);

  if (categories.length === 0) return null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {[{ _id: "", name: "all" }, ...categories].map((c) => (
        <button
          key={c._id}
          onClick={() => onSelect(c._id)}
          className={`shrink-0 rounded-full border px-4 py-1.5 text-sm capitalize transition-colors ${selected === c._id
              ? "border-indigo-600 bg-indigo-600 text-white"
              : "border-slate-200 hover:border-indigo-400 dark:border-slate-700"
            }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
