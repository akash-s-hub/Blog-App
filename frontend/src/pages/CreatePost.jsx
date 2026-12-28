import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import PostEditor from "../components/post/PostEditor";
import { createPost } from "../api/posts.api";

export default function CreatePost() {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    const res = await createPost(data);
    toast.success("Post published");
    navigate(`/post/${res.post.slug}`);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 tracking-tight">Write a post</h1>
      <PostEditor submitLabel="Publish" onSubmit={handleCreate} />
    </div>
  );
}
