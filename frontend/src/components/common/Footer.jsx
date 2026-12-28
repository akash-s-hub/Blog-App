import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row dark:text-slate-400">
        <p>© {new Date().getFullYear()} Stacknote. Built by Akash with the MERN stack.</p>
        <div className="flex gap-4">
          <Link to="/" className="hover:text-indigo-500">Home</Link>
          <a href="https://github.com/akash-s-hub/Blog-App" target="_blank" rel="noreferrer" className="hover:text-indigo-500">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}