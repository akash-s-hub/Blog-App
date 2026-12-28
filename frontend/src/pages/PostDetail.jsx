import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getPostBySlug, deletePost } from "../api/posts.api";
import LikeButton from "../components/post/LikeButton";
import CommentSection from "../components/comment/CommentSection";
import Loader from "../components/common/Loader";
import useAuth from "../hooks/useAuth";
import { formatDate } from "../utils/formatDate";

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
    <article className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
        <Link to={`/profile/${post.author._id}`}>{post.author.username}</Link>
        <span>·</span>
        <span>{formatDate(post.createdAt)}</span>
        {post.category && (
          <>
            <span>·</span>
            <span>{post.category.name}</span>
          </>
        )}
      </div>

      {canDelete && (
        <div className="flex gap-4 text-sm mb-4">
          {isOwner && <Link to={`/edit-post/${post.slug}`} className="text-blue-600">Edit</Link>}
          <button onClick={handleDelete} className="text-red-600">Delete</button>
        </div>
      )}

      <div
        className="prose max-w-none mb-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <LikeButton postId={post._id} initialCount={post.likesCount} />
      <CommentSection postId={post._id} postAuthorId={post.author._id} />
    </article>
  );
}