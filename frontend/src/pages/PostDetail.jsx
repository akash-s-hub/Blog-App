import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getPostBySlug, deletePost } from "../api/posts.api";
import LikeButton from "../components/post/LikeButton";
import CommentSection from "../components/comment/CommentSection";
import Loader from "../components/common/Loader";
import useAuth from "../hooks/useAuth";
import { formatDate } from "../utils/formatDate";
import { cleanHtml } from "../utils/cleanHtml";

export default function PostDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    getPostBySlug(slug)
      .then((res) => setPost(res.post))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loader />;
  if (error || !post) return <p className="text-center mt-10">Post not found.</p>;

  const isOwner = user?._id === post.author?._id;
  const canDelete = isOwner || user?.role === "admin";

  const handleDelete = async () => {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;
    try {
      await deletePost(post._id);
      toast.success("Post deleted");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't delete post");
    }
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {post.category && (
        <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          {post.category.name}
        </span>
      )}
      <h1 className="mt-3 text-3xl font-bold tracking-tight break-words sm:text-4xl">{post.title}</h1>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 dark:border-slate-800">
        <Link to={`/profile/${post.author._id}`} className="flex items-center gap-3">
          {post.author.avatarUrl && (
            <img src={post.author.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
          )}
          <span className="text-sm">
            <span className="block font-medium">{post.author.username}</span>
            <span className="text-slate-500">{formatDate(post.createdAt)}</span>
          </span>
        </Link>

        {canDelete && (
          <div className="flex gap-2">
            {isOwner && <Link to={`/edit-post/${post.slug}`} className="btn-ghost">Edit</Link>}
            <button onClick={handleDelete} className="btn-ghost text-red-600">Delete</button>
          </div>
        )}
      </div>

      <div
        className="prose prose-slate my-8 max-w-none break-words dark:prose-invert prose-a:text-indigo-500"
        dangerouslySetInnerHTML={{ __html: cleanHtml(post.content) }}
      />

      {post.tags?.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2 font-mono text-xs text-slate-500">
          {post.tags.map((tag, i) => <span key={i}>#{tag}</span>)}
        </div>
      )}

      <LikeButton postId={post._id} initialCount={post.likesCount} />
      <CommentSection postId={post._id} postAuthorId={post.author._id} />
    </article>
  );
}