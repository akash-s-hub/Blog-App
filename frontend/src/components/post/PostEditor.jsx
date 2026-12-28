import { useEffect, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import toast from "react-hot-toast";
import { getCategories } from "../../api/categories.api";

const toolbar = [
  [{ header: [1, 2, 3, false] }],
  ["bold", "italic", "underline", "strike"],
  [{ list: "ordered" }, { list: "bullet" }],
  ["blockquote", "code-block", "link"],
  ["clean"],
];

export default function PostEditor({ initial = {}, submitLabel, onSubmit }) {
  const [title, setTitle] = useState(initial.title || "");
  const [content, setContent] = useState(initial.content || "");
  const [category, setCategory] = useState(initial.category?.name || "");
  const [tags, setTags] = useState(initial.tags?.join(", ") || "");
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.categories))
      .catch(() => toast.error("Couldn't load categories"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tagList = tags.split(",").map((t) => t.trim()).filter(Boolean);
    const isEmpty = !content.replace(/<[^>]*>/g, "").trim();

    if (!title.trim() || isEmpty || !category) {
      return toast.error("Title, content and category are required");
    }
    if (tagList.length < 1 || tagList.length > 5) {
      return toast.error("Add 1 to 5 tags");
    }

    setSaving(true);
    try {
      await onSubmit({ title: title.trim(), content, category, tags: tagList });
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't save post");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={120}
        placeholder="Title"
        className="w-full border rounded px-3 py-2"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border rounded px-3 py-2"
      >
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c._id} value={c.name}>{c.name}</option>
        ))}
      </select>
      <input
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="Tags, comma separated (max 5)"
        className="w-full border rounded px-3 py-2"
      />
      <ReactQuill theme="snow" value={content} onChange={setContent} modules={{ toolbar }} />
      <button
        type="submit"
        disabled={saving}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
