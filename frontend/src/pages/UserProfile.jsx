import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PostCard from "../components/post/PostCard";
import Loader from "../components/common/Loader";
import useAuth from "../hooks/useAuth";
import { getPostsByUser } from "../api/posts.api";

export default function UserProfile() {
  const { userId } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null); // { id, author, posts }

  useEffect(() => {
    getPostsByUser(userId)
      .then((res) => setData({ id: userId, author: res.author, posts: res.posts }))
      .catch(() => setData({ id: userId, author: null, posts: [] }));
  }, [userId]);

  if (data?.id !== userId) return <Loader />;
  const { author, posts } = data;
  if (!author) return <p className="text-center mt-10">User not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        {author.avatarUrl && (
          <img src={author.avatarUrl} alt="" className="w-16 h-16 rounded-full object-cover" />
        )}
        <div>
          <h1 className="text-2xl font-bold">{author.username}</h1>
          <p className="text-sm text-gray-600">{author.bio}</p>
          {user?._id === userId && (
            <Link to="/profile/edit" className="text-sm text-blue-600">Edit profile</Link>
          )}
        </div>
      </div>

      <div className="grid gap-4">
        {posts.length === 0 ? (
          <p className="text-gray-500">No posts yet.</p>
        ) : (
          posts.map((p) => <PostCard key={p._id} post={p} />)
        )}
      </div>
    </div>
  );
}
