import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PostCard from "../components/post/PostCard";
import Loader from "../components/common/Loader";
import { searchPosts } from "../api/search.api";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q")?.trim() || "";
  const [result, setResult] = useState({ q: "", posts: [], failed: false });

  useEffect(() => {
    if (!q) return;
    let ignore = false; // drop responses for an older query
    searchPosts(q)
      .then((res) => !ignore && setResult({ q, posts: res.posts, failed: false }))
      .catch(() => !ignore && setResult({ q, posts: [], failed: true }));
    return () => { ignore = true; };
  }, [q]);

  if (!q) return <p className="p-6 text-center text-gray-500">Type something to search.</p>;
  if (result.q !== q) return <Loader />;

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight break-words">Results for "{q}"</h1>
      {result.failed && <p className="text-red-500">Search failed. Try again.</p>}
      {!result.failed && result.posts.length === 0 && (
        <p className="card p-8 text-center text-slate-500">No matches. Try a different word.</p>
      )}
      {result.posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}
