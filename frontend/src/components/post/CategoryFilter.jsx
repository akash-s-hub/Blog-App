import { useEffect, useState } from "react";
import { getCategories } from "../../api/categories.api";

export default function CategoryFilter({ selected, onSelect }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.categories))
      .catch(() => {});
  }, []);

  if (categories.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {[{ _id: "", name: "all" }, ...categories].map((c) => (
        <button
          key={c._id}
          onClick={() => onSelect(c._id)}
          className={`px-3 py-1 rounded-full border text-sm ${selected === c._id ? "bg-blue-600 text-white" : ""}`}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
