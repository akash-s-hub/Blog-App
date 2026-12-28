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
    <div className="max-w-3xl mx-auto p-6 grid gap-4">
      <h1 className="text-xl font-bold">Results for "{q}"</h1>
      {result.failed && <p className="text-red-600">Search failed. Try again.</p>}
      {!result.failed && result.posts.length === 0 && <p className="text-gray-500">No matches.</p>}
      {result.posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}
