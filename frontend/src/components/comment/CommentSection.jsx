import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getComments, addComment, deleteComment } from "../../api/comments.api";
import useAuth from "../../hooks/useAuth";
import { formatDate } from "../../utils/formatDate";

export default function CommentSection({ postId, postAuthorId }) {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getComments(postId)
      .then((res) => setComments(res.comments))
      .catch(() => toast.error("Couldn't load comments"))
      .finally(() => setLoading(false));
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      const res = await addComment(postId, content.trim());
      setComments((prev) => [res.comment, ...prev]);
      setContent("");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Couldn't post comment");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    const prev = comments;
    setComments((c) => c.filter((cm) => cm._id !== commentId)); // optimistic
    try {
      await deleteComment(postId, commentId);
    } catch (err) {
      setComments(prev); // rollback
      toast.error("Couldn't delete comment");
    }
  };

  const canDelete = (comment) =>
    user && (user._id === comment.author._id || user._id === postAuthorId || user.role === "admin");

  return (
    <section className="mt-10">
      <h2 className="mb-4 text-lg font-semibold">Comments ({comments.length})</h2>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={500}
            placeholder="Add a comment..."
            className="input"
          />
          <button type="submit" disabled={submitting || !content.trim()} className="btn-primary">
            Post
          </button>
        </form>
      ) : (
        <p className="mb-6 text-sm text-slate-500">Log in to leave a comment.</p>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="text-sm text-slate-500">No comments yet.</p>
      ) : (
        <ul className="space-y-3">
          {comments.map((c) => (
            <li key={c._id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    {c.author.username}
                    <span className="ml-2 text-xs font-normal text-slate-500">{formatDate(c.createdAt)}</span>
                  </p>
                  <p className="mt-1 text-sm break-words text-slate-700 dark:text-slate-300">{c.content}</p>
                </div>
                {canDelete(c) && (
                  <button onClick={() => handleDelete(c._id)} className="text-xs text-red-500">Delete</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}