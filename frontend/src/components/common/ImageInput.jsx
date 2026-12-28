import { useState, useEffect } from "react";
import { ImagePlus, X } from "lucide-react";

export default function ImageInput({ label, onChange, existingUrl = null }) {
  const [preview, setPreview] = useState(existingUrl);

  // clean up the object URL we create, so we don't leak memory on unmount/change
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      onChange(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange(file);
  };

  const clear = () => {
    setPreview(null);
    onChange(null);
  };

  return (
    <div>
      {label && <label className="block text-sm font-medium mb-1">{label}</label>}
      {preview ? (
        <div className="relative w-24 h-24">
          <img
            src={preview}
            alt="preview"
            className="w-24 h-24 object-cover rounded-full border"
          />
          <button
            type="button"
            onClick={clear}
            className="absolute -top-2 -right-2 card rounded-full p-1"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-2 border-dashed border-slate-300 text-slate-400 hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700">
          <ImagePlus size={24} />
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
      )}
    </div>
  );
}