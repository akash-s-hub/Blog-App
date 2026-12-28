import { Link, useNavigate } from "react-router-dom";
import { LogOut, PenLine, Search } from "lucide-react";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q").trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out");
      navigate("/");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
        <Link to="/" className="font-mono text-lg font-medium tracking-tight">
          <span className="text-indigo-500">#</span>Stacknote
        </Link>

        <form onSubmit={handleSearch} className="relative order-last w-full sm:order-none sm:mx-auto sm:w-72">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input name="q" placeholder="Search posts..." aria-label="Search posts" className="input pl-9" />
        </form>

        <div className="ml-auto flex items-center gap-2 sm:ml-0">
          <ThemeToggle />

          {loading ? (
            <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          ) : isAuthenticated ? (
            <>
              <Link to="/create-post" className="btn-primary">
                <PenLine size={16} />
                <span className="hidden sm:inline">Write</span>
              </Link>
              <Link to={`/profile/${user._id}`} aria-label="Your profile" className="flex items-center gap-2 text-sm font-medium">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {user.username[0].toUpperCase()}
                  </span>
                )}
                <span className="hidden md:inline">{user.username}</span>
              </Link>
              <button onClick={handleLogout} className="btn-ghost !px-2" aria-label="Log out" title="Log out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Log in</Link>
              <Link to="/register" className="btn-primary">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}