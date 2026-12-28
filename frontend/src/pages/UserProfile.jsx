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
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="card mb-6 flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
        {author.avatarUrl ? (
          <img src={author.avatarUrl} alt="" className="h-20 w-20 rounded-full object-cover" />
        ) : (
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-2xl font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {author.username[0].toUpperCase()}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight break-words">{author.username}</h1>
          {author.bio && <p className="text-sm break-words text-slate-600 dark:text-slate-400">{author.bio}</p>}
          <p className="mt-1 font-mono text-xs text-slate-500">{posts.length} {posts.length === 1 ? "post" : "posts"}</p>
        </div>
        {user?._id === userId && <Link to="/profile/edit" className="btn-ghost">Edit profile</Link>}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {posts.length === 0 ? (
          <p className="card p-8 text-center text-slate-500">No posts yet.</p>
        ) : (
          posts.map((p) => <PostCard key={p._id} post={p} />)
        )}
      </div>
    </div>
  );
}
