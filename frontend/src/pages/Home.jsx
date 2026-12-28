import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CategoryFilter from "../components/post/CategoryFilter";
import useInfinitePosts from "../hooks/useInfinitePosts";
import PostCard from "../components/post/PostCard";
import Loader from "../components/common/Loader";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "";

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5 px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Latest posts</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Read, write and share what you're learning.</p>
      </div>
      <CategoryFilter selected={category} onSelect={(id) => setParams(id ? { category: id } : {})} />
      {/* key remounts the list so pagination restarts for each category */}
      <Feed key={category} category={category} />
    </div>
  );
}

function Feed({ category }) {
  const { posts, loading, loadingMore, hasMore, loadMore } = useInfinitePosts(category);
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 1.0 }
    );

    const el = sentinelRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore, loadMore]);

  if (loading) {
    return (
      <div className="grid gap-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="card h-40 animate-pulse" />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="font-medium">No posts here yet.</p>
        <Link to="/create-post" className="btn-primary mt-4">Write the first one</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}

      {hasMore && (
        <div ref={sentinelRef} className="py-4 flex justify-center">
          {loadingMore && <Loader />}
        </div>
      )}
    </div>
  );
}