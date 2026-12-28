import { Link } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import { formatDate } from "../../utils/formatDate";
import { cleanHtml } from "../../utils/cleanHtml";

// turn the post HTML into plain text for the preview
const toText = (html = "") => {
  const spaced = html.replace(/<\/(p|h[1-3]|li|blockquote|pre)>|<br\s*\/?>/g, "$& ");
  return new DOMParser().parseFromString(spaced, "text/html").body.textContent.trim();
};

export default function PostCard({ post }) {
  return (
    <Link to={`/post/${post.slug}`} className="card group block p-5 transition hover:border-indigo-400 dark:hover:border-indigo-500">
      <div className="mb-2 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
        {post.category?.name && (
          <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {post.category.name}
          </span>
        )}
        <span>{formatDate(post.createdAt)}</span>
      </div>

      <h2 className="mb-1 text-lg font-semibold tracking-tight break-words group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
        {post.title}
      </h2>
      <p className="mb-3 line-clamp-2 text-sm break-words text-slate-600 dark:text-slate-400">
        {toText(cleanHtml(post.content))}
      </p>

      {post.tags?.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2 font-mono text-xs text-slate-500">
          {post.tags.map((tag, i) => <span key={i}>#{tag}</span>)}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-2">
          {post.author?.avatarUrl && (
            <img src={post.author.avatarUrl} alt="" className="h-6 w-6 rounded-full object-cover" />
          )}
          {post.author?.username}
        </span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1"><Heart size={14} /> {post.likesCount}</span>
          <span className="flex items-center gap-1"><MessageCircle size={14} /> {post.commentsCount}</span>
        </span>
      </div>
    </Link>
  );
}