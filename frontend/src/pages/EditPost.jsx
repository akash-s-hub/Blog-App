import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import PostEditor from "../components/post/PostEditor";
import Loader from "../components/common/Loader";
import useAuth from "../hooks/useAuth";
import { getPostBySlug, updatePost } from "../api/posts.api";

export default function EditPost() {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPostBySlug(slug)
      .then((res) => setPost(res.post))
      .catch(() => toast.error("Couldn't load post"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Loader />;
  if (!post) return <p className="text-center mt-10">Post not found.</p>;
  // the backend enforces this too
  if (post.author._id !== user._id) return <Navigate to={`/post/${slug}`} replace />;

  const handleUpdate = async (data) => {
    const res = await updatePost(post._id, data);
    toast.success("Post updated");
    navigate(`/post/${res.post.slug}`); // slug changes when the title changes
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 tracking-tight">Edit post</h1>
      <PostEditor initial={post} submitLabel="Save changes" onSubmit={handleUpdate} />
    </div>
  );
}
